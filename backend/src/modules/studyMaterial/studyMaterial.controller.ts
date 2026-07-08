import { Request, Response } from 'express';
import { StudyMaterialService } from './studyMaterial.service';
import { asyncHandler } from '../../common/utils/async-handler';
import { ApiResponse } from '../../common/utils/api-response';
import { AuthenticatedRequest } from '../../common/middleware/auth.middleware';

import prisma from '../../config/db';

export class StudyMaterialController {
  private materialService = new StudyMaterialService();

  uploadMaterial = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { title, description, category, subjectId, semesterId, fileUrl, fileSize } = req.body;
    const uploadedById = (req as AuthenticatedRequest).user?.userId;

    if (!uploadedById) {
      ApiResponse.error(res, 'Unauthenticated request', 401);
      return;
    }

    const material = await this.materialService.uploadMaterial({
      title,
      description,
      category,
      subjectId,
      semesterId,
      fileUrl,
      fileSize: Number(fileSize),
      uploadedById,
    });

    ApiResponse.success(res, 'Study material uploaded successfully', { material }, 201);
  });

  getMaterialById = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const material = await this.materialService.getMaterialById(id);
    ApiResponse.success(res, 'Study material fetched successfully', { material });
  });

  updateMaterial = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const { title, description, category, subjectId, semesterId, fileUrl, fileSize } = req.body;

    const material = await this.materialService.updateMaterial(id, {
      title,
      description,
      category,
      subjectId,
      semesterId,
      fileUrl,
      fileSize: fileSize !== undefined ? Number(fileSize) : undefined,
    });

    ApiResponse.success(res, 'Study material updated successfully', { material });
  });

  deleteMaterial = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const material = await this.materialService.deleteMaterial(id);
    ApiResponse.success(res, 'Study material deleted successfully', { material });
  });

  getMaterials = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { page, limit, search, subjectId, semesterId, category, sortBy, sortOrder } = req.query;

    let resolvedSemesterId = semesterId as string;
    if (req.query.semester) {
      const semNum = Number(req.query.semester);
      if (!isNaN(semNum)) {
        const semesterRecord = await prisma.semester.findFirst({
          where: { name: `Semester ${semNum}` }
        });
        if (semesterRecord) {
          resolvedSemesterId = semesterRecord.id;
        }
      }
    }

    const result = await this.materialService.searchAndFilterMaterials({
      page: page ? Number(page) : undefined,
      limit: limit ? Number(limit) : undefined,
      search: search as string,
      subjectId: subjectId as string,
      semesterId: resolvedSemesterId,
      category: category as any,
      sortBy: sortBy as string,
      sortOrder: sortOrder as any,
    });

    ApiResponse.success(res, 'Study materials fetched successfully', result);
  });

  downloadMaterial = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const fileUrl = await this.materialService.downloadMaterial(id);
    ApiResponse.success(res, 'Study material download registered successfully', { fileUrl });
  });
}
