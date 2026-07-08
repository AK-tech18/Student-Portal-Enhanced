import { Request, Response } from 'express';
import { AcademicGoalService } from './academicGoal.service';
import { asyncHandler } from '../../common/utils/async-handler';
import { ApiResponse } from '../../common/utils/api-response';

export class AcademicGoalController {
  private goalService = new AcademicGoalService();

  createGoal = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const {
      studentId,
      title,
      description,
      targetDate,
      status,
      targetGpa,
      dreamCompany,
      placementYear,
      preferredStudyHours,
      weakSubjects,
      strongSubjects,
      dailyStudyGoal,
    } = req.body;

    const date = targetDate ? new Date(targetDate) : undefined;

    const goal = await this.goalService.createGoal({
      studentId,
      title,
      description,
      targetDate: date,
      status,
      targetGpa: targetGpa !== undefined ? Number(targetGpa) : undefined,
      dreamCompany,
      placementYear: placementYear !== undefined ? Number(placementYear) : undefined,
      preferredStudyHours: preferredStudyHours !== undefined ? Number(preferredStudyHours) : undefined,
      weakSubjects,
      strongSubjects,
      dailyStudyGoal,
    });

    ApiResponse.success(res, 'Academic goal created successfully', { goal }, 201);
  });

  getGoalById = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const goal = await this.goalService.getGoalById(id);
    ApiResponse.success(res, 'Academic goal fetched successfully', { goal });
  });

  updateGoal = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const {
      title,
      description,
      targetDate,
      status,
      targetGpa,
      dreamCompany,
      placementYear,
      preferredStudyHours,
      weakSubjects,
      strongSubjects,
      dailyStudyGoal,
    } = req.body;

    const date = targetDate ? new Date(targetDate) : undefined;

    const goal = await this.goalService.updateGoal(id, {
      title,
      description,
      targetDate: date,
      status,
      targetGpa: targetGpa !== undefined ? Number(targetGpa) : undefined,
      dreamCompany,
      placementYear: placementYear !== undefined ? Number(placementYear) : undefined,
      preferredStudyHours: preferredStudyHours !== undefined ? Number(preferredStudyHours) : undefined,
      weakSubjects,
      strongSubjects,
      dailyStudyGoal,
    });

    ApiResponse.success(res, 'Academic goal updated successfully', { goal });
  });

  deleteGoal = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const goal = await this.goalService.deleteGoal(id);
    ApiResponse.success(res, 'Academic goal deleted successfully', { goal });
  });

  getGoalsByStudent = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { studentId } = req.params;
    const goals = await this.goalService.getGoalsByStudent(studentId);
    ApiResponse.success(res, 'Student academic goals fetched successfully', { goals });
  });

  getAllGoals = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const goals = await this.goalService.getAllGoals();
    ApiResponse.success(res, 'All academic goals fetched successfully', { goals });
  });
}
