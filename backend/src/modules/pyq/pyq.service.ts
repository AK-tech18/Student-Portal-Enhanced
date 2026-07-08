import { PYQRepository } from './pyq.repository';
import { SubjectRepository } from '../subject/subject.repository';
import { SemesterRepository } from '../semester/semester.repository';
import { AppError } from '../../common/utils/app-error';
import { ExamType } from '@prisma/client';

export class PYQService {
  private pyqRepository = new PYQRepository();
  private subjectRepository = new SubjectRepository();
  private semesterRepository = new SemesterRepository();

  async uploadPYQ(data: {
    title: string;
    subjectId: string;
    semesterId: string;
    year: number;
    examType: ExamType;
    fileUrl: string;
    uploadedById: string;
  }) {
    const subject = await this.subjectRepository.findById(data.subjectId);
    if (!subject) throw new AppError('Subject not found', 404);

    const semester = await this.semesterRepository.findById(data.semesterId);
    if (!semester) throw new AppError('Semester not found', 404);

    return this.pyqRepository.create({
      title: data.title,
      subject: { connect: { id: data.subjectId } },
      semester: { connect: { id: data.semesterId } },
      year: data.year,
      examType: data.examType,
      fileUrl: data.fileUrl,
      uploadedBy: { connect: { id: data.uploadedById } },
    });
  }

  async getPYQById(id: string) {
    const pyq = await this.pyqRepository.findById(id);
    if (!pyq) throw new AppError('PYQ not found', 404);

    // Increment views asynchronously
    await this.pyqRepository.incrementViews(id).catch(() => {});
    pyq.views += 1;

    return pyq;
  }

  async updatePYQ(
    id: string,
    data: {
      title?: string;
      subjectId?: string;
      semesterId?: string;
      year?: number;
      examType?: ExamType;
      fileUrl?: string;
    }
  ) {
    const pyq = await this.pyqRepository.findById(id);
    if (!pyq) throw new AppError('PYQ not found', 404);

    if (data.subjectId) {
      const subject = await this.subjectRepository.findById(data.subjectId);
      if (!subject) throw new AppError('Subject not found', 404);
    }

    if (data.semesterId) {
      const semester = await this.semesterRepository.findById(data.semesterId);
      if (!semester) throw new AppError('Semester not found', 404);
    }

    return this.pyqRepository.update(id, data);
  }

  async deletePYQ(id: string) {
    const pyq = await this.pyqRepository.findById(id);
    if (!pyq) throw new AppError('PYQ not found', 404);

    return this.pyqRepository.delete(id);
  }

  async searchAndFilterPYQs(options: {
    page?: number;
    limit?: number;
    search?: string;
    subjectId?: string;
    semesterId?: string;
    year?: number;
    examType?: ExamType;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
  }) {
    const page = options.page || 1;
    const limit = options.limit || 10;
    const skip = (page - 1) * limit;

    const where: any = {};

    if (options.search) {
      where.title = { contains: options.search, mode: 'insensitive' };
    }

    if (options.subjectId) where.subjectId = options.subjectId;
    if (options.semesterId) where.semesterId = options.semesterId;
    if (options.year) where.year = options.year;
    if (options.examType) where.examType = options.examType;

    const sortBy = options.sortBy || 'createdAt';
    const sortOrder = options.sortOrder || 'desc';
    const orderBy = { [sortBy]: sortOrder };

    const { pyqs, total } = await this.pyqRepository.findAndCount({
      skip,
      take: limit,
      where,
      orderBy,
    });

    return {
      pyqs,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async downloadPYQ(id: string) {
    const pyq = await this.pyqRepository.findById(id);
    if (!pyq) throw new AppError('PYQ not found', 404);

    await this.pyqRepository.incrementDownloads(id).catch(() => {});
    return pyq.fileUrl;
  }
}
