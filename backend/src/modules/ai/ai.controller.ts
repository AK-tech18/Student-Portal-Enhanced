import { Request, Response } from 'express';
import { AIService } from './ai.service';
import { asyncHandler } from '../../common/utils/async-handler';
import { ApiResponse } from '../../common/utils/api-response';
import { AuthenticatedRequest } from '../../common/middleware/auth.middleware';

export class AIController {
  private aiService = new AIService();

  analyzePyqs = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { files } = req.body;
    const userId = (req as AuthenticatedRequest).user?.userId;

    if (!userId) {
      ApiResponse.error(res, 'Unauthenticated request', 401);
      return;
    }

    const result = await this.aiService.analyzePyqs(userId, files);
    ApiResponse.success(res, 'PYQ analysis completed successfully', { result });
  });

  chat = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { message, history } = req.body;
    const userId = (req as AuthenticatedRequest).user?.userId;

    if (!userId) {
      ApiResponse.error(res, 'Unauthenticated request', 401);
      return;
    }

    const response = await this.aiService.chat(userId, message, history || []);
    ApiResponse.success(res, 'AI response generated successfully', { response });
  });

  generateStudyPlan = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { goals, weakSubjects, strongSubjects } = req.body;
    const userId = (req as AuthenticatedRequest).user?.userId;

    if (!userId) {
      ApiResponse.error(res, 'Unauthenticated request', 401);
      return;
    }

    const plan = await this.aiService.generateStudyPlan(userId, goals, weakSubjects, strongSubjects);
    ApiResponse.success(res, 'Study plan generated successfully', { plan });
  });

  getLogs = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const userId = (req as AuthenticatedRequest).user?.userId;

    if (!userId) {
      ApiResponse.error(res, 'Unauthenticated request', 401);
      return;
    }

    const logs = await this.aiService.getLogs(userId);
    ApiResponse.success(res, 'AI logs fetched successfully', { logs });
  });
}
