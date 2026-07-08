import { Prisma, DayOfWeek } from '@prisma/client';
import prisma from '../../config/db';

export class TimetableRepository {
  async create(data: Prisma.TimetableEntryCreateInput): Promise<any> {
    return prisma.timetableEntry.create({
      data,
    });
  }

  async findById(id: string): Promise<any | null> {
    return prisma.timetableEntry.findUnique({
      where: { id },
      include: {
        semester: true,
        subject: true,
      },
    });
  }

  async update(id: string, data: Prisma.TimetableEntryUpdateInput): Promise<any> {
    return prisma.timetableEntry.update({
      where: { id },
      data,
    });
  }

  async delete(id: string): Promise<any> {
    return prisma.timetableEntry.delete({
      where: { id },
    });
  }

  async findBySemester(semesterId: string): Promise<any[]> {
    return prisma.timetableEntry.findMany({
      where: { semesterId },
      include: {
        subject: true,
      },
      orderBy: [
        { dayOfWeek: 'asc' },
        { timeSlot: 'asc' },
      ],
    });
  }

  async findBySemesterAndDay(semesterId: string, dayOfWeek: DayOfWeek): Promise<any[]> {
    return prisma.timetableEntry.findMany({
      where: {
        semesterId,
        dayOfWeek,
      },
      include: {
        subject: true,
      },
      orderBy: {
        timeSlot: 'asc',
      },
    });
  }
}
