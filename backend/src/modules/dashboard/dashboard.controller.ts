import { Request, Response } from 'express';
import { DashboardService } from './dashboard.service';
import { asyncHandler } from '../../common/utils/async-handler';
import { ApiResponse } from '../../common/utils/api-response';
import { AuthenticatedRequest } from '../../common/middleware/auth.middleware';

export class DashboardController {
  private dashboardService = new DashboardService();

  getStudentDashboard = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const userId = (req as AuthenticatedRequest).user?.userId;

    if (!userId) {
      ApiResponse.error(res, 'Unauthenticated request', 401);
      return;
    }

    const dashboard = await this.dashboardService.getStudentDashboard(userId);
    ApiResponse.success(res, 'Student dashboard metrics fetched successfully', { dashboard });
  });
}
