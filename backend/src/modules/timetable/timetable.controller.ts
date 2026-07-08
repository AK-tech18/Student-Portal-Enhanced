import { Request, Response } from 'express';
import { TimetableService } from './timetable.service';
import { asyncHandler } from '../../common/utils/async-handler';
import { ApiResponse } from '../../common/utils/api-response';

export class TimetableController {
  private timetableService = new TimetableService();

  createEntry = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { semesterId, subjectId, dayOfWeek, timeSlot, classroom, facultyName } = req.body;
    const entry = await this.timetableService.createEntry({
      semesterId,
      subjectId,
      dayOfWeek,
      timeSlot,
      classroom,
      facultyName,
    });
    ApiResponse.success(res, 'Timetable entry created successfully', { entry }, 201);
  });

  getEntryById = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const entry = await this.timetableService.getEntryById(id);
    ApiResponse.success(res, 'Timetable entry fetched successfully', { entry });
  });

  updateEntry = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const { semesterId, subjectId, dayOfWeek, timeSlot, classroom, facultyName } = req.body;
    const entry = await this.timetableService.updateEntry(id, {
      semesterId,
      subjectId,
      dayOfWeek,
      timeSlot,
      classroom,
      facultyName,
    });
    ApiResponse.success(res, 'Timetable entry updated successfully', { entry });
  });

  deleteEntry = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const entry = await this.timetableService.deleteEntry(id);
    ApiResponse.success(res, 'Timetable entry deleted successfully', { entry });
  });

  getWeeklyTimetable = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { semesterId } = req.params;
    const entries = await this.timetableService.getWeeklyTimetable(semesterId);
    ApiResponse.success(res, 'Weekly timetable fetched successfully', { entries });
  });

  getDailyTimetable = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { semesterId, dayOfWeek } = req.params;
    const entries = await this.timetableService.getDailyTimetable(semesterId, dayOfWeek as any);
    ApiResponse.success(res, 'Daily timetable fetched successfully', { entries });
  });
}
