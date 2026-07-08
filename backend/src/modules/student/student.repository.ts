import { Prisma, StudentProfile } from '@prisma/client';
import prisma from '../../config/db';

export class StudentRepository {
  /**
   * Create a new student profile.
   */
  async create(data: Prisma.StudentProfileCreateInput): Promise<StudentProfile> {
    return prisma.studentProfile.create({
      data,
    });
  }

  /**
   * Find a student profile by its ID.
   */
  async findById(id: string): Promise<StudentProfile | null> {
    return prisma.studentProfile.findUnique({
      where: { id },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            firstName: true,
            lastName: true,
            role: true,
          },
        },
      },
    });
  }

  /**
   * Find a student profile by the underlying user ID.
   */
  async findByUserId(userId: string): Promise<StudentProfile | null> {
    return prisma.studentProfile.findUnique({
      where: { userId },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            firstName: true,
            lastName: true,
            role: true,
          },
        },
      },
    });
  }

  /**
   * Find a student profile by their roll number.
   */
  async findByRollNumber(rollNumber: string): Promise<StudentProfile | null> {
    return prisma.studentProfile.findUnique({
      where: { rollNumber },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            firstName: true,
            lastName: true,
            role: true,
          },
        },
      },
    });
  }

  /**
   * Update student profile details.
   */
  async update(id: string, data: Prisma.StudentProfileUpdateInput): Promise<StudentProfile> {
    return prisma.studentProfile.update({
      where: { id },
      data,
    });
  }

  /**
   * Delete a student profile.
   */
  async delete(id: string): Promise<StudentProfile> {
    return prisma.studentProfile.delete({
      where: { id },
    });
  }

  /**
   * Fetch all student profiles.
   */
  async findAll(): Promise<StudentProfile[]> {
    return prisma.studentProfile.findMany({
      include: {
        user: {
          select: {
            id: true,
            email: true,
            firstName: true,
            lastName: true,
            role: true,
          },
        },
      },
    });
  }
}
