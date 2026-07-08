import { AttendanceRepository } from './attendance.repository';
import { StudentRepository } from '../student/student.repository';
import { SubjectRepository } from '../subject/subject.repository';
import { EnrollmentRepository } from '../enrollment/enrollment.repository';
import { AppError } from '../../common/utils/app-error';
import { Attendance, AttendanceStatus } from '@prisma/client';
import prisma from '../../config/db';

export class AttendanceService {
  private attendanceRepository = new AttendanceRepository();
  private studentRepository = new StudentRepository();
  private subjectRepository = new SubjectRepository();
  private enrollmentRepository = new EnrollmentRepository();

  /**
   * Record attendance for a student in a specific subject.
   */
  async recordAttendance(data: {
    studentId: string;
    subjectId: string;
    date: Date;
    status: AttendanceStatus;
    remarks?: string;
  }): Promise<Attendance> {
    // 1. Verify student exists
    const student = await this.studentRepository.findById(data.studentId);
    if (!student) {
      throw new AppError('Student profile not found', 404);
    }

    // 2. Verify subject exists
    const subject = await this.subjectRepository.findById(data.subjectId);
    if (!subject) {
      throw new AppError('Subject not found', 404);
    }

    // 3. Verify student is enrolled in this subject (under its associated semester)
    const enrollment = await this.enrollmentRepository.findUnique(
      data.studentId,
      data.subjectId,
      subject.semesterId
    );
    if (!enrollment) {
      throw new AppError('Student is not enrolled in this subject', 400);
    }

    // Normalize date to day-only (YYYY-MM-DD 00:00:00) to check unique constraint per day
    const normalizedDate = new Date(data.date);
    normalizedDate.setUTCHours(0, 0, 0, 0);

    // 4. Check if attendance was already recorded for this date
    const existing = await this.attendanceRepository.findUnique(
      data.studentId,
      data.subjectId,
      normalizedDate
    );
    if (existing) {
      throw new AppError('Attendance record already exists for this date', 409);
    }

    return this.attendanceRepository.create({
      student: { connect: { id: data.studentId } },
      subject: { connect: { id: data.subjectId } },
      date: normalizedDate,
      status: data.status,
      remarks: data.remarks,
    });
  }

  /**
   * Fetch an attendance record by ID.
   */
  async getAttendanceById(id: string): Promise<Attendance> {
    const record = await this.attendanceRepository.findById(id);
    if (!record) {
      throw new AppError('Attendance record not found', 404);
    }
    return record;
  }

  /**
   * Update an attendance record.
   */
  async updateAttendance(
    id: string,
    data: { status?: AttendanceStatus; remarks?: string }
  ): Promise<Attendance> {
    await this.getAttendanceById(id); // Throws 404 if not found
    return this.attendanceRepository.update(id, data);
  }

  /**
   * Delete an attendance record.
   */
  async deleteAttendance(id: string): Promise<Attendance> {
    await this.getAttendanceById(id); // Throws 404 if not found
    return this.attendanceRepository.delete(id);
  }

  /**
   * Fetch student's attendance history for a specific subject.
   */
  async getStudentAttendanceHistory(studentId: string, subjectId: string): Promise<Attendance[]> {
    const student = await this.studentRepository.findById(studentId);
    if (!student) {
      throw new AppError('Student profile not found', 404);
    }

    const subject = await this.subjectRepository.findById(subjectId);
    if (!subject) {
      throw new AppError('Subject not found', 404);
    }

    return this.attendanceRepository.findByStudentAndSubject(studentId, subjectId);
  }

  /**
   * Fetch attendance stats and analytics including attendance percentage and classes needed to reach a target.
   */
  async getAttendanceAnalytics(studentId: string, subjectId: string, targetPercentage = 75) {
    const records = await this.getStudentAttendanceHistory(studentId, subjectId);

    const total = records.length;
    let presentCount = 0;
    let lateCount = 0;
    let absentCount = 0;
    let excusedCount = 0;

    records.forEach((r) => {
      switch (r.status) {
        case AttendanceStatus.PRESENT:
          presentCount++;
          break;
        case AttendanceStatus.LATE:
          lateCount++;
          break;
        case AttendanceStatus.ABSENT:
          absentCount++;
          break;
        case AttendanceStatus.EXCUSED:
          excusedCount++;
          break;
      }
    });

    // Treat PRESENT and LATE as attended.
    const attendedCount = presentCount + lateCount;
    const percentage = total > 0 ? (attendedCount / total) * 100 : 100;

    // Calculate classes required to reach the target percentage
    let classesRequiredToTarget = 0;

    if (total > 0 && percentage < targetPercentage) {
      // (attended + x) / (total + x) >= targetPercentage / 100
      // => 100 * attended + 100 * x >= targetPercentage * total + targetPercentage * x
      // => x * (100 - targetPercentage) >= targetPercentage * total - 100 * attended
      classesRequiredToTarget = Math.ceil((targetPercentage * total - 100 * attendedCount) / (100 - targetPercentage));
    }

    return {
      totalClasses: total,
      attendedClasses: attendedCount,
      absentClasses: absentCount,
      excusedClasses: excusedCount,
      statusBreakdown: {
        PRESENT: presentCount,
        LATE: lateCount,
        ABSENT: absentCount,
        EXCUSED: excusedCount,
      },
      attendancePercentage: parseFloat(percentage.toFixed(2)),
      meetsTarget: percentage >= targetPercentage,
      targetPercentageUsed: targetPercentage,
      classesRequiredToTarget,
    };
  }

  /**
   * Fetch all attendance records.
   */
  async getAllAttendanceRecords(): Promise<Attendance[]> {
    return this.attendanceRepository.findAll();
  }

  /**
   * Fetch all attendance logs for a student across all subjects.
   */
  async getStudentAttendanceLogs(studentId: string): Promise<any[]> {
    const student = await this.studentRepository.findById(studentId);
    if (!student) {
      throw new AppError('Student profile not found', 404);
    }
    const records = await prisma.attendance.findMany({
      where: { studentId },
      include: {
        subject: true
      },
      orderBy: {
        date: 'desc'
      },
      take: 30
    });

    const result = [];
    for (const r of records) {
      const timetableEntry = await prisma.timetableEntry.findFirst({
        where: { subjectId: r.subjectId }
      });
      result.push({
        id: r.id,
        date: r.date.toISOString().split('T')[0],
        subject: r.subject.name,
        code: r.subject.code,
        slot: timetableEntry?.timeSlot || '09:00 AM - 10:00 AM',
        faculty: timetableEntry?.facultyName || 'Dr. R. K. Sen',
        status: r.status,
        remarks: r.remarks
      });
    }
    return result;
  }
}
