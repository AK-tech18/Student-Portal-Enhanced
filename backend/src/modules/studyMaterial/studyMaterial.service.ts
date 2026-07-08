import { StudyMaterialRepository } from './studyMaterial.repository';
import { SubjectRepository } from '../subject/subject.repository';
import { SemesterRepository } from '../semester/semester.repository';
import { AppError } from '../../common/utils/app-error';
import { StudyMaterialCategory } from '@prisma/client';

export class StudyMaterialService {
  private materialRepository = new StudyMaterialRepository();
  private subjectRepository = new SubjectRepository();
  private semesterRepository = new SemesterRepository();

  async uploadMaterial(data: {
    title: string;
    description?: string;
    category: StudyMaterialCategory;
    subjectId: string;
    semesterId: string;
    fileUrl: string;
    fileSize: number;
    uploadedById: string;
  }) {
    const subject = await this.subjectRepository.findById(data.subjectId);
    if (!subject) throw new AppError('Subject not found', 404);

    const semester = await this.semesterRepository.findById(data.semesterId);
    if (!semester) throw new AppError('Semester not found', 404);

    return this.materialRepository.create({
      title: data.title,
      description: data.description,
      category: data.category,
      subject: { connect: { id: data.subjectId } },
      semester: { connect: { id: data.semesterId } },
      fileUrl: data.fileUrl,
      fileSize: data.fileSize,
      uploadedBy: { connect: { id: data.uploadedById } },
    });
  }

  async getMaterialById(id: string) {
    const material = await this.materialRepository.findById(id);
    if (!material) throw new AppError('Study material not found', 404);

    // Increment views asynchronously
    await this.materialRepository.incrementViews(id).catch(() => {});
    material.views += 1;

    return material;
  }

  async updateMaterial(
    id: string,
    data: {
      title?: string;
      description?: string;
      category?: StudyMaterialCategory;
      subjectId?: string;
      semesterId?: string;
      fileUrl?: string;
      fileSize?: number;
    }
  ) {
    const material = await this.materialRepository.findById(id);
    if (!material) throw new AppError('Study material not found', 404);

    if (data.subjectId) {
      const subject = await this.subjectRepository.findById(data.subjectId);
      if (!subject) throw new AppError('Subject not found', 404);
    }

    if (data.semesterId) {
      const semester = await this.semesterRepository.findById(data.semesterId);
      if (!semester) throw new AppError('Semester not found', 404);
    }

    return this.materialRepository.update(id, data);
  }

  async deleteMaterial(id: string) {
    const material = await this.materialRepository.findById(id);
    if (!material) throw new AppError('Study material not found', 404);

    return this.materialRepository.delete(id);
  }

  async searchAndFilterMaterials(options: {
    page?: number;
    limit?: number;
    search?: string;
    subjectId?: string;
    semesterId?: string;
    category?: StudyMaterialCategory;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
  }) {
    const page = options.page || 1;
    const limit = options.limit || 10;
    const skip = (page - 1) * limit;

    const where: any = {};

    if (options.search) {
      where.OR = [
        { title: { contains: options.search, mode: 'insensitive' } },
        { description: { contains: options.search, mode: 'insensitive' } },
      ];
    }

    if (options.subjectId) where.subjectId = options.subjectId;
    if (options.semesterId) where.semesterId = options.semesterId;
    if (options.category) where.category = options.category;

    const sortBy = options.sortBy || 'createdAt';
    const sortOrder = options.sortOrder || 'desc';
    const orderBy = { [sortBy]: sortOrder };

    const { materials, total } = await this.materialRepository.findAndCount({
      skip,
      take: limit,
      where,
      orderBy,
    });

    return {
      materials,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async downloadMaterial(id: string) {
    const material = await this.materialRepository.findById(id);
    if (!material) throw new AppError('Study material not found', 404);

    await this.materialRepository.incrementDownloads(id).catch(() => {});
    return material.fileUrl;
  }
}
