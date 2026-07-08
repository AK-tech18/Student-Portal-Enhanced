import { TimetableRepository } from './timetable.repository';
import { SubjectRepository } from '../subject/subject.repository';
import { SemesterRepository } from '../semester/semester.repository';
import { AppError } from '../../common/utils/app-error';
import { TimetableEntry, DayOfWeek } from '@prisma/client';

export class TimetableService {
  private timetableRepository = new TimetableRepository();
  private subjectRepository = new SubjectRepository();
  private semesterRepository = new SemesterRepository();

  async createEntry(data: {
    semesterId: string;
    subjectId: string;
    dayOfWeek: DayOfWeek;
    timeSlot: string;
    classroom: string;
    facultyName: string;
  }): Promise<TimetableEntry> {
    const semester = await this.semesterRepository.findById(data.semesterId);
    if (!semester) throw new AppError('Semester not found', 404);

    const subject = await this.subjectRepository.findById(data.subjectId);
    if (!subject) throw new AppError('Subject not found', 404);

    if (subject.semesterId !== data.semesterId) {
      throw new AppError('Subject must belong to the specified semester', 400);
    }

    return this.timetableRepository.create({
      semester: { connect: { id: data.semesterId } },
      subject: { connect: { id: data.subjectId } },
      dayOfWeek: data.dayOfWeek,
      timeSlot: data.timeSlot,
      classroom: data.classroom,
      facultyName: data.facultyName,
    });
  }

  async getEntryById(id: string): Promise<TimetableEntry> {
    const entry = await this.timetableRepository.findById(id);
    if (!entry) throw new AppError('Timetable entry not found', 404);
    return entry;
  }

  async updateEntry(
    id: string,
    data: {
      semesterId?: string;
      subjectId?: string;
      dayOfWeek?: DayOfWeek;
      timeSlot?: string;
      classroom?: string;
      facultyName?: string;
    }
  ): Promise<TimetableEntry> {
    const entry = await this.getEntryById(id);

    const semesterId = data.semesterId || entry.semesterId;
    const subjectId = data.subjectId || entry.subjectId;

    if (data.semesterId) {
      const semester = await this.semesterRepository.findById(data.semesterId);
      if (!semester) throw new AppError('Semester not found', 404);
    }

    if (data.subjectId) {
      const subject = await this.subjectRepository.findById(data.subjectId);
      if (!subject) throw new AppError('Subject not found', 404);

      if (subject.semesterId !== semesterId) {
        throw new AppError('Subject must belong to the specified semester', 400);
      }
    }

    return this.timetableRepository.update(id, data);
  }

  async deleteEntry(id: string): Promise<TimetableEntry> {
    await this.getEntryById(id); // Throws 404 if not found
    return this.timetableRepository.delete(id);
  }

  async getWeeklyTimetable(semesterId: string): Promise<TimetableEntry[]> {
    const semester = await this.semesterRepository.findById(semesterId);
    if (!semester) throw new AppError('Semester not found', 404);

    return this.timetableRepository.findBySemester(semesterId);
  }

  async getDailyTimetable(semesterId: string, dayOfWeek: DayOfWeek): Promise<TimetableEntry[]> {
    const semester = await this.semesterRepository.findById(semesterId);
    if (!semester) throw new AppError('Semester not found', 404);

    return this.timetableRepository.findBySemesterAndDay(semesterId, dayOfWeek);
  }
}
