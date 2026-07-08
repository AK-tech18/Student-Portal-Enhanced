import { Request, Response } from 'express';
import { StudentService } from './student.service';
import { asyncHandler } from '../../common/utils/async-handler';
import { ApiResponse } from '../../common/utils/api-response';

export class StudentController {
  private studentService = new StudentService();

  createProfile = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { userId, rollNumber, dateOfBirth, photoUrl, department, phoneNumber, address, batch } = req.body;
    const dob = dateOfBirth ? new Date(dateOfBirth) : undefined;
    const profile = await this.studentService.createProfile({
      userId,
      rollNumber,
      dateOfBirth: dob,
      photoUrl,
      department,
      phoneNumber,
      address,
      batch,
    });
    ApiResponse.success(res, 'Student profile created successfully', { profile }, 201);
  });

  getProfileById = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const profile = await this.studentService.getProfileById(id);
    ApiResponse.success(res, 'Student profile fetched successfully', { profile });
  });

  getProfileByUserId = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { userId } = req.params;
    const profile = await this.studentService.getProfileByUserId(userId);
    ApiResponse.success(res, 'Student profile fetched successfully', { profile });
  });

  updateProfile = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const { rollNumber, dateOfBirth, photoUrl, department, phoneNumber, address, batch, bio, university, section, user } = req.body;
    const dob = dateOfBirth ? new Date(dateOfBirth) : undefined;
    const profile = await this.studentService.updateProfile(id, {
      rollNumber,
      dateOfBirth: dob,
      photoUrl,
      department,
      phoneNumber,
      address,
      batch,
      bio,
      university,
      section,
      user,
    });
    ApiResponse.success(res, 'Student profile updated successfully', { profile });
  });

  uploadPhoto = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const { photoUrl } = req.body;
    const profile = await this.studentService.uploadPhoto(id, photoUrl);
    ApiResponse.success(res, 'Profile photo URL updated successfully (backend metadata only)', { profile });
  });

  deleteProfile = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const profile = await this.studentService.deleteProfile(id);
    ApiResponse.success(res, 'Student profile deleted successfully', { profile });
  });

  getAllProfiles = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const profiles = await this.studentService.getAllProfiles();
    ApiResponse.success(res, 'All student profiles fetched successfully', { profiles });
  });
}
