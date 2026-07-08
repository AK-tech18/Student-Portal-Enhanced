import { Request, Response } from 'express';
import { NotificationService } from './notification.service';
import { asyncHandler } from '../../common/utils/async-handler';
import { ApiResponse } from '../../common/utils/api-response';
import { AuthenticatedRequest } from '../../common/middleware/auth.middleware';

export class NotificationController {
  private service = new NotificationService();

  getNotifications = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const userId = (req as AuthenticatedRequest).user?.userId;
    if (!userId) {
      ApiResponse.error(res, 'Unauthenticated request', 401);
      return;
    }
    const notifications = await this.service.getNotifications(userId);
    ApiResponse.success(res, 'Notifications retrieved successfully', { notifications });
  });

  markRead = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const userId = (req as AuthenticatedRequest).user?.userId;
    if (!userId) {
      ApiResponse.error(res, 'Unauthenticated request', 401);
      return;
    }
    const notification = await this.service.markRead(id, userId);
    ApiResponse.success(res, 'Notification marked as read', { notification });
  });

  markAllRead = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const userId = (req as AuthenticatedRequest).user?.userId;
    if (!userId) {
      ApiResponse.error(res, 'Unauthenticated request', 401);
      return;
    }
    await this.service.markAllRead(userId);
    ApiResponse.success(res, 'All notifications marked as read');
  });

  deleteNotification = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const userId = (req as AuthenticatedRequest).user?.userId;
    if (!userId) {
      ApiResponse.error(res, 'Unauthenticated request', 401);
      return;
    }
    await this.service.deleteNotification(id, userId);
    ApiResponse.success(res, 'Notification deleted successfully');
  });

  getUnreadCount = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const userId = (req as AuthenticatedRequest).user?.userId;
    if (!userId) {
      ApiResponse.error(res, 'Unauthenticated request', 401);
      return;
    }
    const count = await this.service.getUnreadCount(userId);
    ApiResponse.success(res, 'Unread count retrieved successfully', { count });
  });
}
