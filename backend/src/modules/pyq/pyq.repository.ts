import { Prisma } from '@prisma/client';
import prisma from '../../config/db';

export class PYQRepository {
  async create(data: Prisma.PYQCreateInput): Promise<any> {
    return prisma.pYQ.create({
      data,
    });
  }

  async findById(id: string): Promise<any | null> {
    return prisma.pYQ.findUnique({
      where: { id },
      include: {
        subject: true,
        semester: true,
        uploadedBy: {
          select: {
            id: true,
            email: true,
            firstName: true,
            lastName: true,
          },
        },
      },
    });
  }

  async update(id: string, data: Prisma.PYQUpdateInput): Promise<any> {
    return prisma.pYQ.update({
      where: { id },
      data,
    });
  }

  async delete(id: string): Promise<any> {
    return prisma.pYQ.delete({
      where: { id },
    });
  }

  async findAndCount(options: { skip: number; take: number; where: any; orderBy: any }): Promise<{ pyqs: any[]; total: number }> {
    const [pyqs, total] = await prisma.$transaction([
      prisma.pYQ.findMany({
        skip: options.skip,
        take: options.take,
        where: options.where,
        orderBy: options.orderBy,
        include: {
          subject: true,
          semester: true,
          uploadedBy: {
            select: {
              firstName: true,
              lastName: true,
            },
          },
        },
      }),
      prisma.pYQ.count({
        where: options.where,
      }),
    ]);

    return { pyqs, total };
  }

  async incrementDownloads(id: string): Promise<any> {
    return prisma.pYQ.update({
      where: { id },
      data: {
        downloads: {
          increment: 1,
        },
      },
    });
  }

  async incrementViews(id: string): Promise<any> {
    return prisma.pYQ.update({
      where: { id },
      data: {
        views: {
          increment: 1,
        },
      },
    });
  }
}
