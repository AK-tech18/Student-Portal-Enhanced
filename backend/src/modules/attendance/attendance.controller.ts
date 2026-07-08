import { Request, Response } from 'express';
import { AttendanceService } from './attendance.service';
import { asyncHandler } from '../../common/utils/async-handler';
import { ApiResponse } from '../../common/utils/api-response';

export class AttendanceController {
  private attendanceService = new AttendanceService();

  recordAttendance = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { studentId, subjectId, date, status, remarks } = req.body;
    const attendanceDate = new Date(date);
    const record = await this.attendanceService.recordAttendance({
      studentId,
      subjectId,
      date: attendanceDate,
      status,
      remarks,
    });
    ApiResponse.success(res, 'Attendance recorded successfully', { record }, 201);
  });

  getAttendanceById = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const record = await this.attendanceService.getAttendanceById(id);
    ApiResponse.success(res, 'Attendance record fetched successfully', { record });
  });

  updateAttendance = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const { status, remarks } = req.body;
    const record = await this.attendanceService.updateAttendance(id, { status, remarks });
    ApiResponse.success(res, 'Attendance record updated successfully', { record });
  });

  deleteAttendance = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const record = await this.attendanceService.deleteAttendance(id);
    ApiResponse.success(res, 'Attendance record deleted successfully', { record });
  });

  getStudentAttendanceHistory = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { studentId, subjectId } = req.params;
    const history = await this.attendanceService.getStudentAttendanceHistory(studentId, subjectId);
    ApiResponse.success(res, 'Student attendance history fetched successfully', { history });
  });

  getAttendanceAnalytics = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { studentId, subjectId } = req.params;
    const { target } = req.query;
    const targetPercent = target ? Number(target) : 75;
    const analytics = await this.attendanceService.getAttendanceAnalytics(studentId, subjectId, targetPercent);
    ApiResponse.success(res, 'Student attendance analytics fetched successfully', analytics);
  });

  getAllAttendanceRecords = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const records = await this.attendanceService.getAllAttendanceRecords();
    ApiResponse.success(res, 'All attendance records fetched successfully', { records });
  });

  getStudentAttendanceLogs = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { studentId } = req.params;
    const logs = await this.attendanceService.getStudentAttendanceLogs(studentId);
    ApiResponse.success(res, 'Student attendance logs fetched successfully', { logs });
  });
}
