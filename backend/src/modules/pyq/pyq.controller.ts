import { Request, Response } from 'express';
import { PYQService } from './pyq.service';
import { asyncHandler } from '../../common/utils/async-handler';
import { ApiResponse } from '../../common/utils/api-response';
import { AuthenticatedRequest } from '../../common/middleware/auth.middleware';

import prisma from '../../config/db';

export class PYQController {
  private pyqService = new PYQService();

  uploadPYQ = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { title, subjectId, semesterId, year, examType, fileUrl } = req.body;
    const uploadedById = (req as AuthenticatedRequest).user?.userId;

    if (!uploadedById) {
      ApiResponse.error(res, 'Unauthenticated request', 401);
      return;
    }

    const pyq = await this.pyqService.uploadPYQ({
      title,
      subjectId,
      semesterId,
      year: Number(year),
      examType,
      fileUrl,
      uploadedById,
    });

    ApiResponse.success(res, 'PYQ uploaded successfully', { pyq }, 201);
  });

  getPYQById = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const pyq = await this.pyqService.getPYQById(id);
    ApiResponse.success(res, 'PYQ fetched successfully', { pyq });
  });

  updatePYQ = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const { title, subjectId, semesterId, year, examType, fileUrl } = req.body;

    const pyq = await this.pyqService.updatePYQ(id, {
      title,
      subjectId,
      semesterId,
      year: year !== undefined ? Number(year) : undefined,
      examType,
      fileUrl,
    });

    ApiResponse.success(res, 'PYQ updated successfully', { pyq });
  });

  deletePYQ = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const pyq = await this.pyqService.deletePYQ(id);
    ApiResponse.success(res, 'PYQ deleted successfully', { pyq });
  });

  getPYQs = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { page, limit, search, subjectId, semesterId, year, examType, sortBy, sortOrder } = req.query;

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

    const result = await this.pyqService.searchAndFilterPYQs({
      page: page ? Number(page) : undefined,
      limit: limit ? Number(limit) : undefined,
      search: search as string,
      subjectId: subjectId as string,
      semesterId: resolvedSemesterId,
      year: year ? Number(year) : undefined,
      examType: examType as any,
      sortBy: sortBy as string,
      sortOrder: sortOrder as any,
    });

    ApiResponse.success(res, 'PYQs fetched successfully', result);
  });

  downloadPYQ = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const fileUrl = await this.pyqService.downloadPYQ(id);
    ApiResponse.success(res, 'PYQ download registered successfully', { fileUrl });
  });
}
