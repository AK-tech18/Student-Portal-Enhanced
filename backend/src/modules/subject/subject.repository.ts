import { Prisma, Subject } from '@prisma/client';
import prisma from '../../config/db';

export class SubjectRepository {
  /**
   * Create a new subject.
   */
  async create(data: Prisma.SubjectCreateInput): Promise<Subject> {
    return prisma.subject.create({
      data,
    });
  }

  /**
   * Find a subject by ID.
   */
  async findById(id: string): Promise<Subject | null> {
    return prisma.subject.findUnique({
      where: { id },
      include: {
        semester: true,
      },
    });
  }

  /**
   * Find a subject by code.
   */
  async findByCode(code: string): Promise<Subject | null> {
    return prisma.subject.findUnique({
      where: { code },
      include: {
        semester: true,
      },
    });
  }

  /**
   * Update subject details.
   */
  async update(id: string, data: Prisma.SubjectUpdateInput): Promise<Subject> {
    return prisma.subject.update({
      where: { id },
      data,
    });
  }

  /**
   * Delete a subject.
   */
  async delete(id: string): Promise<Subject> {
    return prisma.subject.delete({
      where: { id },
    });
  }

  /**
   * Fetch all subjects.
   */
  async findAll(): Promise<Subject[]> {
    return prisma.subject.findMany({
      include: {
        semester: true,
      },
    });
  }

  /**
   * Fetch subjects associated with a specific semester.
   */
  async findBySemesterId(semesterId: string): Promise<Subject[]> {
    return prisma.subject.findMany({
      where: { semesterId },
      include: {
        semester: true,
      },
    });
  }

  /**
   * Fetch subjects associated with a specific department.
   */
  async findByDepartment(department: string): Promise<Subject[]> {
    return prisma.subject.findMany({
      where: { department },
      include: {
        semester: true,
      },
    });
  }
}
