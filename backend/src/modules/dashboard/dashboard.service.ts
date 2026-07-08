import { StudentService } from '../student/student.service';
import prisma from '../../config/db';
import { SemesterService } from '../semester/semester.service';
import { AttendanceService } from '../attendance/attendance.service';
import { AcademicGoalService } from '../academicGoal/academicGoal.service';
import { TimetableService } from '../timetable/timetable.service';
import { NoteRepository } from '../note/note.repository';
import { PYQRepository } from '../pyq/pyq.repository';
import { AnnouncementRepository } from '../announcement/announcement.repository';
import { EnrollmentService } from '../enrollment/enrollment.service';
import { AppError } from '../../common/utils/app-error';
import { DayOfWeek } from '@prisma/client';

export class DashboardService {
  private studentService = new StudentService();
  private semesterService = new SemesterService();
  private attendanceService = new AttendanceService();
  private goalService = new AcademicGoalService();
  private timetableService = new TimetableService();
  private enrollmentService = new EnrollmentService();

  private noteRepository = new NoteRepository();
  private pyqRepository = new PYQRepository();
  private announcementRepository = new AnnouncementRepository();

  private getDayOfWeekEnum(): DayOfWeek {
    const days: DayOfWeek[] = [
      DayOfWeek.SUNDAY,
      DayOfWeek.MONDAY,
      DayOfWeek.TUESDAY,
      DayOfWeek.WEDNESDAY,
      DayOfWeek.THURSDAY,
      DayOfWeek.FRIDAY,
      DayOfWeek.SATURDAY,
    ];
    const today = new Date().getDay();
    return days[today];
  }

  async getStudentDashboard(userId: string) {
    // 1. Fetch student profile with auto-create fallback
    let student;
    try {
      student = await this.studentService.getProfileByUserId(userId);
    } catch (err) {
      console.warn(`Profile not found for user ${userId}. Attempting to auto-create defaults.`);
      try {
        const user = await prisma.user.findUnique({ where: { id: userId } });
        if (user && user.role === 'STUDENT') {
          let rollNumber = `BE/${Math.floor(10000 + Math.random() * 90000)}/22`;
          const existingRoll = await prisma.studentProfile.findUnique({ where: { rollNumber } });
          if (existingRoll) {
            rollNumber = `BE/${Math.floor(10000 + Math.random() * 90000)}/22`;
          }

          student = await prisma.studentProfile.create({
            data: {
              userId,
              rollNumber,
              department: 'Computer Science & Engineering',
              batch: '2022-2026',
            },
            include: {
              user: {
                select: {
                  id: true,
                  email: true,
                  firstName: true,
                  lastName: true,
                  role: true,
                }
              }
            }
          });

          // Ensure default Semester exists
          let semester = await prisma.semester.findFirst();
          if (!semester) {
            await prisma.semester.create({
              data: {
                name: 'Semester 6',
                startDate: new Date('2026-01-01'),
                endDate: new Date('2026-12-31'),
              },
            });
          }

          // Create default Academic Goal
          await prisma.academicGoal.create({
            data: {
              studentId: student.id,
              title: 'Maintain High GPA',
              description: 'Keep SGPA/CGPA above 8.5',
              targetGpa: 8.5,
              status: 'IN_PROGRESS',
            },
          });
        }
      } catch (createErr) {
        console.error('Failed to auto-create student profile on the fly:', createErr);
      }
    }

    if (!student) {
      // Fallback to empty dashboard data gracefully
      const user = await prisma.user.findUnique({ where: { id: userId } });
      return {
        studentName: user ? `${user.firstName} ${user.lastName}` : 'Guest User',
        rollNumber: 'N/A',
        department: 'N/A',
        batch: 'N/A',
        photoUrl: null,
        currentSemester: null,
        cgpa: 0,
        sgpa: 0,
        overallAttendancePercentage: 100,
        todaysTimetable: [],
        recentNotes: [],
        recentPYQs: [],
        announcements: [],
        academicGoals: [],
      };
    }

    const studentId = student.id;

    // 2. Fetch academic summary (CGPA, Credits, Semester History)
    const academicSummary = await this.semesterService.getStudentAcademicSummary(studentId).catch(() => ({
      cgpa: 0,
      creditsEarned: 0,
      creditsRemaining: 0,
      semesterHistory: [],
    }));

    // 3. Fetch current active semester
    const currentSemester = await this.semesterService.getCurrentSemester().catch(() => null);

    // 4. Calculate overall attendance percentage across current semester enrolled subjects
    const enrollments = await this.enrollmentService.getEnrollmentsByStudent(studentId).catch(() => []);
    const currentSemesterEnrollments = currentSemester 
      ? enrollments.filter((e: any) => e.semesterId === currentSemester.id)
      : enrollments;
      
    let totalClassesAttendedSum = 0;
    let totalClassesHeldSum = 0;

    for (const e of currentSemesterEnrollments) {
      const stats = await this.attendanceService.getAttendanceAnalytics(studentId, e.subjectId).catch(() => null);
      if (stats) {
        totalClassesAttendedSum += stats.attendedClasses;
        totalClassesHeldSum += stats.totalClasses;
      }
    }

    const overallAttendancePercentage = totalClassesHeldSum > 0 
      ? parseFloat(((totalClassesAttendedSum / totalClassesHeldSum) * 100).toFixed(2))
      : 100.0;

    // 5. Fetch today's timetable entries
    let todaysTimetable: any[] = [];
    if (currentSemester) {
      const todayEnum = this.getDayOfWeekEnum();
      todaysTimetable = await this.timetableService.getDailyTimetable(currentSemester.id, todayEnum).catch(() => []);
    }

    // 6. Fetch recent notes (top 5)
    const notesResult = await this.noteRepository.findAndCount({
      skip: 0,
      take: 5,
      where: currentSemester ? { semesterId: currentSemester.id } : {},
      orderBy: { createdAt: 'desc' },
    }).catch(() => ({ notes: [] }));

    // 7. Fetch recent PYQs (top 5)
    const pyqsResult = await this.pyqRepository.findAndCount({
      skip: 0,
      take: 5,
      where: currentSemester ? { semesterId: currentSemester.id } : {},
      orderBy: { createdAt: 'desc' },
    }).catch(() => ({ pyqs: [] }));

    // 8. Fetch active announcements
    const activeAnnouncements = await this.announcementRepository.findActive(new Date()).catch(() => []);

    // 9. Fetch academic goals
    const goals = await this.goalService.getGoalsByStudent(studentId).catch(() => []);

    // 9.5 Fetch upcoming exams
    let upcomingExams: any[] = [];
    if (currentSemester) {
      upcomingExams = await prisma.exam.findMany({
        where: {
          subject: {
            semesterId: currentSemester.id
          }
        },
        include: {
          subject: true
        },
        orderBy: {
          date: 'asc'
        }
      }).catch(() => []);
    }

    // Extract current semester SGPA from history
    let currentSemesterSgpa = 0;
    if (currentSemester && academicSummary.semesterHistory) {
      const currentHist = academicSummary.semesterHistory.find((h: any) => h.semesterId === currentSemester.id);
      if (currentHist) {
        currentSemesterSgpa = currentHist.sgpa;
      }
    }

    return {
      studentName: `${(student as any).user.firstName} ${(student as any).user.lastName}`,
      rollNumber: student.rollNumber,
      department: student.department,
      batch: student.batch,
      photoUrl: student.photoUrl,
      currentSemester: currentSemester ? { id: currentSemester.id, name: currentSemester.name } : null,
      cgpa: academicSummary.cgpa,
      sgpa: currentSemesterSgpa,
      creditsEarned: academicSummary.creditsEarned,
      creditsRemaining: academicSummary.creditsRemaining,
      semesterHistory: academicSummary.semesterHistory,
      overallAttendancePercentage,
      todaysTimetable,
      recentNotes: notesResult.notes,
      recentPYQs: pyqsResult.pyqs,
      announcements: activeAnnouncements,
      academicGoals: goals,
      upcomingExams: upcomingExams.map(ex => ({
        subjectCode: ex.subject.code,
        subjectName: ex.subject.name,
        date: ex.date,
        type: ex.type,
        priority: ex.priority
      })),
    };
  }
}
