import { Request, Response } from 'express';
import { AnnouncementService } from './announcement.service';
import { asyncHandler } from '../../common/utils/async-handler';
import { ApiResponse } from '../../common/utils/api-response';
import { AuthenticatedRequest } from '../../common/middleware/auth.middleware';

export class AnnouncementController {
  private announcementService = new AnnouncementService();

  createAnnouncement = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { title, content, expiryDate, priority, category } = req.body;
    const uploadedById = (req as AuthenticatedRequest).user?.userId;

    if (!uploadedById) {
      ApiResponse.error(res, 'Unauthenticated request', 401);
      return;
    }

    const expiry = expiryDate ? new Date(expiryDate) : undefined;

    const announcement = await this.announcementService.createAnnouncement({
      title,
      content,
      expiryDate: expiry,
      priority,
      category,
      uploadedById,
    });

    ApiResponse.success(res, 'Announcement created successfully', { announcement }, 201);
  });

  getAnnouncementById = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const announcement = await this.announcementService.getAnnouncementById(id);
    ApiResponse.success(res, 'Announcement fetched successfully', { announcement });
  });

  updateAnnouncement = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const { title, content, expiryDate, priority, category } = req.body;
    const expiry = expiryDate ? new Date(expiryDate) : undefined;

    const announcement = await this.announcementService.updateAnnouncement(id, {
      title,
      content,
      expiryDate: expiry,
      priority,
      category,
    });

    ApiResponse.success(res, 'Announcement updated successfully', { announcement });
  });

  deleteAnnouncement = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const announcement = await this.announcementService.deleteAnnouncement(id);
    ApiResponse.success(res, 'Announcement deleted successfully', { announcement });
  });

  getActiveAnnouncements = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const announcements = await this.announcementService.getActiveAnnouncements();
    ApiResponse.success(res, 'Active announcements fetched successfully', { announcements });
  });

  getAllAnnouncements = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const announcements = await this.announcementService.getAllAnnouncements();
    ApiResponse.success(res, 'All announcements fetched successfully', { announcements });
  });
}
