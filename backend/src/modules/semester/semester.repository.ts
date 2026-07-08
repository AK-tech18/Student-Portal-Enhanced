import { Prisma, Semester } from '@prisma/client';
import prisma from '../../config/db';

export class SemesterRepository {
  /**
   * Create a new semester.
   */
  async create(data: Prisma.SemesterCreateInput): Promise<Semester> {
    return prisma.semester.create({
      data,
    });
  }

  /**
   * Find a semester by ID.
   */
  async findById(id: string): Promise<Semester | null> {
    return prisma.semester.findUnique({
      where: { id },
      include: {
        subjects: true,
      },
    });
  }

  /**
   * Update semester details.
   */
  async update(id: string, data: Prisma.SemesterUpdateInput): Promise<Semester> {
    return prisma.semester.update({
      where: { id },
      data,
    });
  }

  /**
   * Delete a semester.
   */
  async delete(id: string): Promise<Semester> {
    return prisma.semester.delete({
      where: { id },
    });
  }

  /**
   * Fetch all semesters.
   */
  async findAll(): Promise<Semester[]> {
    return prisma.semester.findMany({
      orderBy: {
        startDate: 'desc',
      },
    });
  }
}
