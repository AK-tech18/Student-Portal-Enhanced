import { Request, Response } from 'express';
import { StorageService } from './storage.service';
import { StorageRepository } from './storage.repository';
import { asyncHandler } from '../../common/utils/async-handler';
import { ApiResponse } from '../../common/utils/api-response';
import { AuthenticatedRequest } from '../../common/middleware/auth.middleware';

export class StorageController {
  private storageService = new StorageService();
  private storageRepository = new StorageRepository();

  uploadGenericFile = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    if (!req.file) {
      ApiResponse.error(res, 'No file uploaded', 400);
      return;
    }

    const result = await this.storageService.uploadFile(req.file);
    ApiResponse.success(res, 'File uploaded successfully', result);
  });

  uploadProfilePicture = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    if (!req.file) {
      ApiResponse.error(res, 'No file uploaded', 400);
      return;
    }

    const userId = (req as AuthenticatedRequest).user?.userId;
    if (!userId) {
      ApiResponse.error(res, 'Unauthenticated request', 401);
      return;
    }

    const result = await this.storageService.uploadFile(req.file, 'avatar');
    try {
      await this.storageRepository.updateProfilePhoto(userId, result.url);
    } catch (err: any) {
      // If student profile doesn't exist, we still return the url so the frontend can use it to create profile
      console.warn('Student profile not found for photo update, returning url only:', err.message);
    }

    ApiResponse.success(res, 'Profile picture uploaded successfully', result);
  });

  uploadNoteFile = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { noteId } = req.params;
    if (!req.file) {
      ApiResponse.error(res, 'No file uploaded', 400);
      return;
    }

    const result = await this.storageService.uploadFile(req.file, 'note');
    await this.storageRepository.updateNoteFile(noteId, result.url);

    ApiResponse.success(res, 'Note file uploaded successfully', result);
  });

  uploadPYQFile = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { pyqId } = req.params;
    if (!req.file) {
      ApiResponse.error(res, 'No file uploaded', 400);
      return;
    }

    const result = await this.storageService.uploadFile(req.file, 'pyq');
    await this.storageRepository.updatePYQFile(pyqId, result.url);

    ApiResponse.success(res, 'PYQ file uploaded successfully', result);
  });

  uploadStudyMaterialFile = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { materialId } = req.params;
    if (!req.file) {
      ApiResponse.error(res, 'No file uploaded', 400);
      return;
    }

    const result = await this.storageService.uploadFile(req.file, 'study_material');
    await this.storageRepository.updateStudyMaterialFile(materialId, result.url);

    ApiResponse.success(res, 'Study material file uploaded successfully', result);
  });

  deleteFile = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { key } = req.params;
    await this.storageService.deleteFile(key);
    ApiResponse.success(res, 'File deleted successfully');
  });

  getSignedUrl = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { key } = req.params;
    const url = await this.storageService.getSignedUrl(key);
    ApiResponse.success(res, 'Signed URL retrieved successfully', { url });
  });
}
