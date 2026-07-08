import { Request, Response } from 'express';
import { SemesterService } from './semester.service';
import { asyncHandler } from '../../common/utils/async-handler';
import { ApiResponse } from '../../common/utils/api-response';

export class SemesterController {
  private semesterService = new SemesterService();

  createSemester = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { name, startDate, endDate } = req.body;
    const start = new Date(startDate);
    const end = new Date(endDate);
    const semester = await this.semesterService.createSemester({ name, startDate: start, endDate: end });
    ApiResponse.success(res, 'Semester created successfully', { semester }, 201);
  });

  getSemesterById = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const semester = await this.semesterService.getSemesterById(id);
    ApiResponse.success(res, 'Semester fetched successfully', { semester });
  });

  getCurrentSemester = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const semester = await this.semesterService.getCurrentSemester();
    ApiResponse.success(res, 'Current active semester fetched successfully', { semester });
  });

  getStudentPerformanceSummary = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { studentId } = req.params;
    const summary = await this.semesterService.getStudentAcademicSummary(studentId);
    ApiResponse.success(res, 'Student performance summary fetched successfully', summary);
  });

  updateSemester = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const { name, startDate, endDate } = req.body;
    const start = startDate ? new Date(startDate) : undefined;
    const end = endDate ? new Date(endDate) : undefined;
    const semester = await this.semesterService.updateSemester(id, { name, startDate: start, endDate: end });
    ApiResponse.success(res, 'Semester updated successfully', { semester });
  });

  deleteSemester = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const semester = await this.semesterService.deleteSemester(id);
    ApiResponse.success(res, 'Semester deleted successfully', { semester });
  });

  getAllSemesters = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const semesters = await this.semesterService.getAllSemesters();
    ApiResponse.success(res, 'All semesters fetched successfully', { semesters });
  });
}
