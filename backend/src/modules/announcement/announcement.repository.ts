import { Prisma } from '@prisma/client';
import prisma from '../../config/db';

export class AnnouncementRepository {
  async create(data: Prisma.AnnouncementCreateInput): Promise<any> {
    return prisma.announcement.create({
      data,
    });
  }

  async findById(id: string): Promise<any | null> {
    return prisma.announcement.findUnique({
      where: { id },
      include: {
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

  async update(id: string, data: Prisma.AnnouncementUpdateInput): Promise<any> {
    return prisma.announcement.update({
      where: { id },
      data,
    });
  }

  async delete(id: string): Promise<any> {
    return prisma.announcement.delete({
      where: { id },
    });
  }

  async findActive(now: Date): Promise<any[]> {
    return prisma.announcement.findMany({
      where: {
        OR: [
          { expiryDate: null },
          { expiryDate: { gte: now } },
        ],
      },
      orderBy: [
        { priority: 'desc' },
        { createdAt: 'desc' },
      ],
      include: {
        uploadedBy: {
          select: {
            firstName: true,
            lastName: true,
          },
        },
      },
    });
  }

  async findAll(): Promise<any[]> {
    return prisma.announcement.findMany({
      orderBy: {
        createdAt: 'desc',
      },
      include: {
        uploadedBy: {
          select: {
            firstName: true,
            lastName: true,
          },
        },
      },
    });
  }
}
