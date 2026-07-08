import { StudentService } from './student.service';
import { StudentRepository } from './student.repository';
import { AppError } from '../../common/utils/app-error';

jest.mock('./student.repository');

describe('StudentService', () => {
  let studentService: StudentService;
  let mockRepository: jest.Mocked<StudentRepository>;

  beforeEach(() => {
    jest.clearAllMocks();
    studentService = new StudentService();
    mockRepository = (studentService as any).studentRepository as jest.Mocked<StudentRepository>;
  });

  describe('createProfile', () => {
    it('should create student profile successfully if user is unique and roll number is free', async () => {
      mockRepository.findByUserId.mockResolvedValue(null);
      mockRepository.findByRollNumber.mockResolvedValue(null);
      mockRepository.create.mockResolvedValue({
        id: 'profile-uuid',
        userId: 'user-uuid',
        rollNumber: 'ROLL2026',
        dateOfBirth: new Date('2000-01-01'),
        photoUrl: null,
        department: 'CS',
        phoneNumber: null,
        address: null,
        batch: '2026',
        createdAt: new Date(),
        updatedAt: new Date(),
      });

      const profile = await studentService.createProfile({
        userId: 'user-uuid',
        rollNumber: 'ROLL2026',
        dateOfBirth: new Date('2000-01-01'),
        department: 'CS',
        batch: '2026',
      });

      expect(profile).toBeDefined();
      expect(profile.rollNumber).toBe('ROLL2026');
      expect(mockRepository.create).toHaveBeenCalledTimes(1);
    });

    it('should throw AppError if profile already exists for this user', async () => {
      mockRepository.findByUserId.mockResolvedValue({ id: 'profile-uuid' } as any);

      await expect(
        studentService.createProfile({ userId: 'user-uuid', rollNumber: 'ROLL2026' })
      ).rejects.toThrow(new AppError('Student profile already exists for this user', 400));
    });

    it('should throw AppError if roll number is already in use', async () => {
      mockRepository.findByUserId.mockResolvedValue(null);
      mockRepository.findByRollNumber.mockResolvedValue({ id: 'other-profile-uuid' } as any);

      await expect(
        studentService.createProfile({ userId: 'user-uuid', rollNumber: 'ROLL2026' })
      ).rejects.toThrow(new AppError('Roll number is already in use', 409));
    });
  });

  describe('getProfileById', () => {
    it('should return profile if found', async () => {
      const mockProfile = { id: 'profile-uuid', rollNumber: 'R1' } as any;
      mockRepository.findById.mockResolvedValue(mockProfile);

      const profile = await studentService.getProfileById('profile-uuid');
      expect(profile).toBe(mockProfile);
    });

    it('should throw AppError if profile not found', async () => {
      mockRepository.findById.mockResolvedValue(null);

      await expect(
        studentService.getProfileById('profile-uuid')
      ).rejects.toThrow(new AppError('Student profile not found', 404));
    });
  });
});
