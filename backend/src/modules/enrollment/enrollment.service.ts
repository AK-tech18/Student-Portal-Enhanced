import { EnrollmentRepository } from './enrollment.repository';
import { StudentRepository } from '../student/student.repository';
import { SubjectRepository } from '../subject/subject.repository';
import { SemesterRepository } from '../semester/semester.repository';
import { AppError } from '../../common/utils/app-error';
import { EnrollmentStatus } from '@prisma/client';
import prisma from '../../config/db';

export class EnrollmentService {
  private enrollmentRepository = new EnrollmentRepository();
  private studentRepository = new StudentRepository();
  private subjectRepository = new SubjectRepository();
  private semesterRepository = new SemesterRepository();

  /**
   * Enroll a student in a subject for a semester.
   */
  async enrollStudent(data: {
    studentId: string;
    subjectId: string;
    semesterId: string;
  }): Promise<any> {
    // 1. Verify student profile exists
    const student = await this.studentRepository.findById(data.studentId);
    if (!student) {
      throw new AppError('Student profile not found', 404);
    }

    // 2. Verify subject exists
    const subject = await this.subjectRepository.findById(data.subjectId);
    if (!subject) {
      throw new AppError('Subject not found', 404);
    }

    // 3. Verify semester exists
    const semester = await this.semesterRepository.findById(data.semesterId);
    if (!semester) {
      throw new AppError('Semester not found', 404);
    }

    // 4. Verify that the subject belongs to the given semester
    if (subject.semesterId !== data.semesterId) {
      throw new AppError('The specified subject is not offered in this semester', 400);
    }

    // 5. Check if the student is already enrolled in this subject in this semester
    const existing = await this.enrollmentRepository.findUnique(
      data.studentId,
      data.subjectId,
      data.semesterId
    );
    if (existing) {
      throw new AppError('Student is already enrolled in this subject for this semester', 409);
    }

    return this.enrollmentRepository.create({
      student: { connect: { id: data.studentId } },
      subject: { connect: { id: data.subjectId } },
      semester: { connect: { id: data.semesterId } },
    });
  }

  /**
   * Find an enrollment by ID.
   */
  async getEnrollmentById(id: string): Promise<any> {
    const enrollment = await this.enrollmentRepository.findById(id);
    if (!enrollment) {
      throw new AppError('Enrollment record not found', 404);
    }
    return enrollment;
  }

  /**
   * Update enrollment grade and/or status.
   */
  async updateEnrollment(
    id: string,
    data: { status?: EnrollmentStatus; grade?: string }
  ): Promise<any> {
    await this.getEnrollmentById(id); // Throws 404 if not found
    return this.enrollmentRepository.update(id, data);
  }

  /**
   * Cancel/delete an enrollment.
   */
  async cancelEnrollment(id: string): Promise<any> {
    await this.getEnrollmentById(id); // Throws 404 if not found
    return this.enrollmentRepository.delete(id);
  }

  /**
   * Fetch all enrollments for a specific student profile.
   */
  async getEnrollmentsByStudent(studentId: string): Promise<any[]> {
    const student = await this.studentRepository.findById(studentId);
    if (!student) {
      throw new AppError('Student profile not found', 404);
    }
    return this.enrollmentRepository.findByStudentId(studentId);
  }

  /**
   * Fetch subjects associated with student enrollments.
   */
  async getStudentSubjects(studentId: string): Promise<any[]> {
    const enrollments = await this.getEnrollmentsByStudent(studentId);
    const result = [];
    
    for (const e of enrollments) {
      // Query attendance records directly
      const attendanceRecords = await prisma.attendance.findMany({
        where: {
          studentId,
          subjectId: e.subjectId,
        },
      });
      
      const total = attendanceRecords.length;
      const attended = attendanceRecords.filter(
        (r) => r.status === 'PRESENT' || r.status === 'LATE'
      ).length;
      const absent = attendanceRecords.filter(
        (r) => r.status === 'ABSENT'
      ).length;
      const leaves = attendanceRecords.filter(
        (r) => r.status === 'EXCUSED'
      ).length;
      const percentage = total > 0 ? parseFloat(((attended / total) * 100).toFixed(2)) : 100.0;
      
      // Attempt to fetch faculty name from timetable entry
      const timetableEntry = await prisma.timetableEntry.findFirst({
        where: { subjectId: e.subjectId }
      });
      
      result.push({
        id: e.subject.id,
        code: e.subject.code,
        name: e.subject.name,
        description: e.subject.description,
        credits: e.subject.credits,
        department: e.subject.department,
        semesterId: e.subject.semesterId,
        semester: e.semester.name,
        facultyName: timetableEntry?.facultyName || 'Dr. R. K. Sen',
        attendance: {
          attended,
          absent,
          leaves,
          total,
          percentage,
        },
      });
    }
    
    return result;
  }

  /**
   * Fetch students enrolled in a specific subject.
   */
  async getSubjectStudents(subjectId: string): Promise<any[]> {
    const subject = await this.subjectRepository.findById(subjectId);
    if (!subject) {
      throw new AppError('Subject not found', 404);
    }
    const enrollments = await this.enrollmentRepository.findBySubjectId(subjectId);
    return enrollments.map((e) => ({
      enrollmentId: e.id,
      status: e.status,
      grade: e.grade,
      enrollmentDate: e.enrollmentDate,
      student: e.student,
      semester: e.semester,
    }));
  }

  /**
   * Fetch all enrollments.
   */
  async getAllEnrollments(): Promise<any[]> {
    return this.enrollmentRepository.findAll();
  }
}
