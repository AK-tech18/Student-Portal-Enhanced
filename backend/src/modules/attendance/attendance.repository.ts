import { Prisma, Attendance } from '@prisma/client';
import prisma from '../../config/db';

export class AttendanceRepository {
  /**
   * Create a new attendance record.
   */
  async create(data: Prisma.AttendanceCreateInput): Promise<Attendance> {
    return prisma.attendance.create({
      data,
    });
  }

  /**
   * Find an attendance record by ID.
   */
  async findById(id: string): Promise<Attendance | null> {
    return prisma.attendance.findUnique({
      where: { id },
      include: {
        student: {
          include: {
            user: {
              select: {
                firstName: true,
                lastName: true,
              },
            },
          },
        },
        subject: true,
      },
    });
  }

  /**
   * Find a unique attendance record using student ID, subject ID, and exact date.
   */
  async findUnique(studentId: string, subjectId: string, date: Date): Promise<Attendance | null> {
    return prisma.attendance.findUnique({
      where: {
        studentId_subjectId_date: {
          studentId,
          subjectId,
          date,
        },
      },
    });
  }

  /**
   * Fetch attendance records for a specific student and subject.
   */
  async findByStudentAndSubject(studentId: string, subjectId: string): Promise<Attendance[]> {
    return prisma.attendance.findMany({
      where: {
        studentId,
        subjectId,
      },
      orderBy: {
        date: 'desc',
      },
    });
  }

  /**
   * Update an attendance record.
   */
  async update(id: string, data: Prisma.AttendanceUpdateInput): Promise<Attendance> {
    return prisma.attendance.update({
      where: { id },
      data,
    });
  }

  /**
   * Delete an attendance record.
   */
  async delete(id: string): Promise<Attendance> {
    return prisma.attendance.delete({
      where: { id },
    });
  }

  /**
   * Fetch all attendance records.
   */
  async findAll(): Promise<Attendance[]> {
    return prisma.attendance.findMany({
      include: {
        student: {
          include: {
            user: {
              select: {
                firstName: true,
                lastName: true,
              },
            },
          },
        },
        subject: true,
      },
    });
  }
}
