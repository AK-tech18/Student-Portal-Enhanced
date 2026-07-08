import { Request, Response } from 'express';
import { AdminService } from './admin.service';
import { asyncHandler } from '../../common/utils/async-handler';
import { ApiResponse } from '../../common/utils/api-response';

export class AdminController {
  private adminService = new AdminService();

  getAnalytics = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const analytics = await this.adminService.getGeneralAnalytics();
    ApiResponse.success(res, 'Admin analytics retrieved successfully', { analytics });
  });
}
