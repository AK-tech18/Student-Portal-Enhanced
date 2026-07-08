import { Prisma } from '@prisma/client';
import prisma from '../../config/db';

export class EnrollmentRepository {
  /**
   * Create a new enrollment.
   */
  async create(data: Prisma.EnrollmentCreateInput): Promise<any> {
    return prisma.enrollment.create({
      data,
    });
  }

  /**
   * Find an enrollment by ID.
   */
  async findById(id: string): Promise<any | null> {
    return prisma.enrollment.findUnique({
      where: { id },
      include: {
        student: {
          include: {
            user: {
              select: {
                id: true,
                firstName: true,
                lastName: true,
                email: true,
              },
            },
          },
        },
        subject: true,
        semester: true,
      },
    });
  }

  /**
   * Find a unique enrollment using student ID, subject ID, and semester ID.
   */
  async findUnique(studentId: string, subjectId: string, semesterId: string): Promise<any | null> {
    return prisma.enrollment.findUnique({
      where: {
        studentId_subjectId_semesterId: {
          studentId,
          subjectId,
          semesterId,
        },
      },
    });
  }

  /**
   * Fetch all enrollments for a specific student.
   */
  async findByStudentId(studentId: string): Promise<any[]> {
    return prisma.enrollment.findMany({
      where: { studentId },
      include: {
        subject: true,
        semester: true,
      },
    });
  }

  /**
   * Fetch all enrollments for a specific subject.
   */
  async findBySubjectId(subjectId: string): Promise<any[]> {
    return prisma.enrollment.findMany({
      where: { subjectId },
      include: {
        student: {
          include: {
            user: {
              select: {
                id: true,
                firstName: true,
                lastName: true,
                email: true,
              },
            },
          },
        },
        semester: true,
      },
    });
  }

  /**
   * Update enrollment details.
   */
  async update(id: string, data: Prisma.EnrollmentUpdateInput): Promise<any> {
    return prisma.enrollment.update({
      where: { id },
      data,
    });
  }

  /**
   * Delete an enrollment.
   */
  async delete(id: string): Promise<any> {
    return prisma.enrollment.delete({
      where: { id },
    });
  }

  /**
   * Fetch all enrollments.
   */
  async findAll(): Promise<any[]> {
    return prisma.enrollment.findMany({
      include: {
        student: {
          include: {
            user: {
              select: {
                id: true,
                firstName: true,
                lastName: true,
                email: true,
              },
            },
          },
        },
        subject: true,
        semester: true,
      },
    });
  }
}
