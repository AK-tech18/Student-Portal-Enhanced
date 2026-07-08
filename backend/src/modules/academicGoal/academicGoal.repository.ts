import { Prisma, AcademicGoal } from '@prisma/client';
import prisma from '../../config/db';

export class AcademicGoalRepository {
  /**
   * Create a new academic goal.
   */
  async create(data: Prisma.AcademicGoalCreateInput): Promise<AcademicGoal> {
    return prisma.academicGoal.create({
      data,
    });
  }

  /**
   * Find an academic goal by ID.
   */
  async findById(id: string): Promise<AcademicGoal | null> {
    return prisma.academicGoal.findUnique({
      where: { id },
      include: {
        student: true,
      },
    });
  }

  /**
   * Fetch all academic goals for a specific student.
   */
  async findByStudentId(studentId: string): Promise<AcademicGoal[]> {
    return prisma.academicGoal.findMany({
      where: { studentId },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  /**
   * Update an academic goal.
   */
  async update(id: string, data: Prisma.AcademicGoalUpdateInput): Promise<AcademicGoal> {
    return prisma.academicGoal.update({
      where: { id },
      data,
    });
  }

  /**
   * Delete an academic goal.
   */
  async delete(id: string): Promise<AcademicGoal> {
    return prisma.academicGoal.delete({
      where: { id },
    });
  }

  /**
   * Fetch all academic goals.
   */
  async findAll(): Promise<AcademicGoal[]> {
    return prisma.academicGoal.findMany({
      include: {
        student: true,
      },
    });
  }
}
