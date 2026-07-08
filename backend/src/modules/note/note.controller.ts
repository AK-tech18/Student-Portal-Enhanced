import { Request, Response } from 'express';
import { NoteService } from './note.service';
import { asyncHandler } from '../../common/utils/async-handler';
import { ApiResponse } from '../../common/utils/api-response';
import { AuthenticatedRequest } from '../../common/middleware/auth.middleware';

import prisma from '../../config/db';

export class NoteController {
  private noteService = new NoteService();

  uploadNote = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { title, description, subjectId, semesterId, branch, fileUrl, fileType, fileSize } = req.body;
    const uploadedById = (req as AuthenticatedRequest).user?.userId;

    if (!uploadedById) {
      ApiResponse.error(res, 'Unauthenticated request', 401);
      return;
    }

    const note = await this.noteService.uploadNote({
      title,
      description,
      subjectId,
      semesterId,
      branch,
      uploadedById,
      fileUrl,
      fileType,
      fileSize: Number(fileSize),
    });

    ApiResponse.success(res, 'Note uploaded successfully', { note }, 201);
  });

  getNoteById = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    // Attempt to extract student profile ID if request is authenticated as student
    const studentProfileId = (req as any).user?.studentProfileId || undefined;

    const note = await this.noteService.getNoteById(id, studentProfileId);
    ApiResponse.success(res, 'Note fetched successfully', { note });
  });

  updateNote = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const { title, description, subjectId, semesterId, branch, fileUrl, fileType, fileSize } = req.body;

    const note = await this.noteService.updateNote(id, {
      title,
      description,
      subjectId,
      semesterId,
      branch,
      fileUrl,
      fileType,
      fileSize: fileSize !== undefined ? Number(fileSize) : undefined,
    });

    ApiResponse.success(res, 'Note updated successfully', { note });
  });

  deleteNote = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const note = await this.noteService.deleteNote(id);
    ApiResponse.success(res, 'Note deleted successfully', { note });
  });

  getNotes = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { page, limit, search, subjectId, semesterId, branch, uploadedById, sortBy, sortOrder } = req.query;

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

    const result = await this.noteService.searchAndFilterNotes({
      page: page ? Number(page) : undefined,
      limit: limit ? Number(limit) : undefined,
      search: search as string,
      subjectId: subjectId as string,
      semesterId: resolvedSemesterId,
      branch: branch as string,
      uploadedById: uploadedById as string,
      sortBy: sortBy as string,
      sortOrder: sortOrder as any,
    });

    ApiResponse.success(res, 'Notes fetched successfully', result);
  });

  downloadNote = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const fileUrl = await this.noteService.downloadNote(id);
    ApiResponse.success(res, 'Note download registered successfully', { fileUrl });
  });

  toggleBookmark = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const { studentProfileId } = req.body; // or extract from session

    if (!studentProfileId) {
      ApiResponse.error(res, 'Student Profile ID is required to bookmark', 400);
      return;
    }

    const result = await this.noteService.toggleBookmark(studentProfileId, id);
    const msg = result.bookmarked ? 'Note bookmarked successfully' : 'Bookmark removed successfully';
    ApiResponse.success(res, msg, result);
  });

  toggleLike = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const { studentProfileId } = req.body;

    if (!studentProfileId) {
      ApiResponse.error(res, 'Student Profile ID is required to like', 400);
      return;
    }

    const result = await this.noteService.toggleLike(studentProfileId, id);
    const msg = result.liked ? 'Note liked successfully' : 'Like removed successfully';
    ApiResponse.success(res, msg, result);
  });
}
