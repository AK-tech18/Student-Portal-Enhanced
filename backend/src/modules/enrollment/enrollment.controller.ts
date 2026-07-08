import { Request, Response } from 'express';
import { EnrollmentService } from './enrollment.service';
import { asyncHandler } from '../../common/utils/async-handler';
import { ApiResponse } from '../../common/utils/api-response';

export class EnrollmentController {
  private enrollmentService = new EnrollmentService();

  enrollStudent = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { studentId, subjectId, semesterId } = req.body;
    const enrollment = await this.enrollmentService.enrollStudent({ studentId, subjectId, semesterId });
    ApiResponse.success(res, 'Student enrolled successfully', { enrollment }, 201);
  });

  getEnrollmentById = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const enrollment = await this.enrollmentService.getEnrollmentById(id);
    ApiResponse.success(res, 'Enrollment fetched successfully', { enrollment });
  });

  updateEnrollment = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const { status, grade } = req.body;
    const enrollment = await this.enrollmentService.updateEnrollment(id, { status, grade });
    ApiResponse.success(res, 'Enrollment updated successfully', { enrollment });
  });

  cancelEnrollment = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const enrollment = await this.enrollmentService.cancelEnrollment(id);
    ApiResponse.success(res, 'Enrollment cancelled successfully', { enrollment });
  });

  getEnrollmentsByStudent = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { studentId } = req.params;
    const enrollments = await this.enrollmentService.getEnrollmentsByStudent(studentId);
    ApiResponse.success(res, 'Student enrollments fetched successfully', { enrollments });
  });

  getStudentSubjects = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { studentId } = req.params;
    const subjects = await this.enrollmentService.getStudentSubjects(studentId);
    ApiResponse.success(res, 'Student subjects fetched successfully', { subjects });
  });

  getSubjectStudents = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { subjectId } = req.params;
    const students = await this.enrollmentService.getSubjectStudents(subjectId);
    ApiResponse.success(res, 'Subject students fetched successfully', { students });
  });

  getAllEnrollments = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const enrollments = await this.enrollmentService.getAllEnrollments();
    ApiResponse.success(res, 'All enrollments fetched successfully', { enrollments });
  });
}
