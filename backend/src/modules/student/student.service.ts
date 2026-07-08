import { StudentRepository } from './student.repository';
import { AppError } from '../../common/utils/app-error';
import { StudentProfile } from '@prisma/client';

export class StudentService {
  private studentRepository = new StudentRepository();

  /**
   * Create a new student profile.
   */
  async createProfile(data: {
    userId: string;
    rollNumber: string;
    dateOfBirth?: Date;
    photoUrl?: string;
    department?: string;
    phoneNumber?: string;
    address?: string;
    batch?: string;
  }): Promise<StudentProfile> {
    // Check if profile already exists for this user
    const existingProfile = await this.studentRepository.findByUserId(data.userId);
    if (existingProfile) {
      throw new AppError('Student profile already exists for this user', 400);
    }

    // Check if roll number is already taken
    const existingRoll = await this.studentRepository.findByRollNumber(data.rollNumber);
    if (existingRoll) {
      throw new AppError('Roll number is already in use', 409);
    }

    return this.studentRepository.create({
      user: { connect: { id: data.userId } },
      rollNumber: data.rollNumber,
      dateOfBirth: data.dateOfBirth,
      photoUrl: data.photoUrl,
      department: data.department,
      phoneNumber: data.phoneNumber,
      address: data.address,
      batch: data.batch,
    });
  }

  /**
   * Fetch a student profile by ID.
   */
  async getProfileById(id: string): Promise<StudentProfile> {
    const profile = await this.studentRepository.findById(id);
    if (!profile) {
      throw new AppError('Student profile not found', 404);
    }
    return profile;
  }

  /**
   * Fetch a student profile by its associated User ID.
   */
  async getProfileByUserId(userId: string): Promise<StudentProfile> {
    const profile = await this.studentRepository.findByUserId(userId);
    if (!profile) {
      throw new AppError('Student profile not found for this user', 404);
    }
    return profile;
  }

  /**
   * Update student profile details.
   */
  async updateProfile(
    id: string,
    data: {
      rollNumber?: string;
      dateOfBirth?: Date;
      photoUrl?: string;
      department?: string;
      phoneNumber?: string;
      address?: string;
      batch?: string;
      bio?: string;
      university?: string;
      section?: string;
      user?: {
        firstName?: string;
        lastName?: string;
      };
    }
  ): Promise<StudentProfile> {
    const profile = await this.getProfileById(id);

    if (data.rollNumber && data.rollNumber !== profile.rollNumber) {
      const existingRoll = await this.studentRepository.findByRollNumber(data.rollNumber);
      if (existingRoll) {
        throw new AppError('Roll number is already in use', 409);
      }
    }

    const { user, ...profileData } = data;
    const updateData: any = { ...profileData };

    if (user) {
      updateData.user = {
        update: {
          firstName: user.firstName,
          lastName: user.lastName,
        }
      };
    }

    return this.studentRepository.update(id, updateData);
  }

  /**
   * Upload profile photo URL (prepare backend metadata storage).
   */
  async uploadPhoto(id: string, photoUrl: string): Promise<StudentProfile> {
    await this.getProfileById(id); // Verifies profile exists
    return this.studentRepository.update(id, { photoUrl });
  }

  /**
   * Delete a student profile.
   */
  async deleteProfile(id: string): Promise<StudentProfile> {
    await this.getProfileById(id); // Throws 404 if not found
    return this.studentRepository.delete(id);
  }

  /**
   * Fetch all student profiles.
   */
  async getAllProfiles(): Promise<StudentProfile[]> {
    return this.studentRepository.findAll();
  }
}
