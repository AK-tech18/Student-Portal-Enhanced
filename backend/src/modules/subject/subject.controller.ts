import { Request, Response } from 'express';
import { SubjectService } from './subject.service';
import { asyncHandler } from '../../common/utils/async-handler';
import { ApiResponse } from '../../common/utils/api-response';

export class SubjectController {
  private subjectService = new SubjectService();

  createSubject = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { code, name, description, credits, department, semesterId } = req.body;
    const subject = await this.subjectService.createSubject({
      code,
      name,
      description,
      credits: Number(credits),
      department,
      semesterId,
    });
    ApiResponse.success(res, 'Subject created successfully', { subject }, 201);
  });

  getSubjectById = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const subject = await this.subjectService.getSubjectById(id);
    ApiResponse.success(res, 'Subject fetched successfully', { subject });
  });

  updateSubject = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const { code, name, description, credits, department, semesterId } = req.body;
    const subject = await this.subjectService.updateSubject(id, {
      code,
      name,
      description,
      credits: credits !== undefined ? Number(credits) : undefined,
      department,
      semesterId,
    });
    ApiResponse.success(res, 'Subject updated successfully', { subject });
  });

  deleteSubject = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const subject = await this.subjectService.deleteSubject(id);
    ApiResponse.success(res, 'Subject deleted successfully', { subject });
  });

  getAllSubjects = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const subjects = await this.subjectService.getAllSubjects();
    ApiResponse.success(res, 'All subjects fetched successfully', { subjects });
  });

  getSubjectsBySemester = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { semesterId } = req.params;
    const subjects = await this.subjectService.getSubjectsBySemester(semesterId);
    ApiResponse.success(res, 'Subjects fetched successfully for the semester', { subjects });
  });

  getSubjectsByDepartment = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { department } = req.params;
    const subjects = await this.subjectService.getSubjectsByDepartment(department);
    ApiResponse.success(res, 'Subjects fetched successfully for the department', { subjects });
  });
}
