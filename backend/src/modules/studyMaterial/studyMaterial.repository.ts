import { Prisma } from '@prisma/client';
import prisma from '../../config/db';

export class StudyMaterialRepository {
  async create(data: Prisma.StudyMaterialCreateInput): Promise<any> {
    return prisma.studyMaterial.create({
      data,
    });
  }

  async findById(id: string): Promise<any | null> {
    return prisma.studyMaterial.findUnique({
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

  async update(id: string, data: Prisma.StudyMaterialUpdateInput): Promise<any> {
    return prisma.studyMaterial.update({
      where: { id },
      data,
    });
  }

  async delete(id: string): Promise<any> {
    return prisma.studyMaterial.delete({
      where: { id },
    });
  }

  async findAndCount(options: { skip: number; take: number; where: any; orderBy: any }): Promise<{ materials: any[]; total: number }> {
    const [materials, total] = await prisma.$transaction([
      prisma.studyMaterial.findMany({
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
      prisma.studyMaterial.count({
        where: options.where,
      }),
    ]);

    return { materials, total };
  }

  async incrementDownloads(id: string): Promise<any> {
    return prisma.studyMaterial.update({
      where: { id },
      data: {
        downloads: {
          increment: 1,
        },
      },
    });
  }

  async incrementViews(id: string): Promise<any> {
    return prisma.studyMaterial.update({
      where: { id },
      data: {
        views: {
          increment: 1,
        },
      },
    });
  }
}
