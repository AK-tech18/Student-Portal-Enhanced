import { AttendanceService } from './attendance.service';
import { AttendanceRepository } from './attendance.repository';
import { StudentRepository } from '../student/student.repository';
import { SubjectRepository } from '../subject/subject.repository';
import { EnrollmentRepository } from '../enrollment/enrollment.repository';
import { AttendanceStatus } from '@prisma/client';

jest.mock('./attendance.repository');
jest.mock('../student/student.repository');
jest.mock('../subject/subject.repository');
jest.mock('../enrollment/enrollment.repository');

describe('AttendanceService - Analytics & Target Calculations', () => {
  let service: AttendanceService;
  let mockAttendanceRepo: jest.Mocked<AttendanceRepository>;
  let mockStudentRepo: jest.Mocked<StudentRepository>;
  let mockSubjectRepo: jest.Mocked<SubjectRepository>;

  beforeEach(() => {
    jest.clearAllMocks();
    service = new AttendanceService();
    mockAttendanceRepo = (service as any).attendanceRepository as jest.Mocked<AttendanceRepository>;
    mockStudentRepo = (service as any).studentRepository as jest.Mocked<StudentRepository>;
    mockSubjectRepo = (service as any).subjectRepository as jest.Mocked<SubjectRepository>;
  });

  describe('getAttendanceAnalytics', () => {
    it('should compute exact attendance percentage and classes needed to reach target', async () => {
      mockStudentRepo.findById.mockResolvedValue({ id: 'stud-1' } as any);
      mockSubjectRepo.findById.mockResolvedValue({ id: 'sub-1' } as any);

      // 4 classes: 2 PRESENT, 1 LATE (treated as present), 1 ABSENT => 3/4 = 75%
      const mockHistory = [
        { id: '1', status: AttendanceStatus.PRESENT },
        { id: '2', status: AttendanceStatus.PRESENT },
        { id: '3', status: AttendanceStatus.LATE },
        { id: '4', status: AttendanceStatus.ABSENT },
      ] as any[];

      mockAttendanceRepo.findByStudentAndSubject.mockResolvedValue(mockHistory);

      const analytics = await service.getAttendanceAnalytics('stud-1', 'sub-1', 75);

      expect(analytics.totalClasses).toBe(4);
      expect(analytics.attendedClasses).toBe(3);
      expect(analytics.absentClasses).toBe(1);
      expect(analytics.attendancePercentage).toBe(75);
      expect(analytics.meetsTarget).toBe(true);
      expect(analytics.classesRequiredToTarget).toBe(0);
    });

    it('should compute additional classes required if below target', async () => {
      mockStudentRepo.findById.mockResolvedValue({ id: 'stud-1' } as any);
      mockSubjectRepo.findById.mockResolvedValue({ id: 'sub-1' } as any);

      // 5 classes: 3 PRESENT, 2 ABSENT => 3/5 = 60%. Target = 80%.
      // (3 + x) / (5 + x) >= 0.8 => 3 + x >= 4 + 0.8x => 0.2x >= 1 => x >= 5 classes.
      const mockHistory = [
        { id: '1', status: AttendanceStatus.PRESENT },
        { id: '2', status: AttendanceStatus.PRESENT },
        { id: '3', status: AttendanceStatus.PRESENT },
        { id: '4', status: AttendanceStatus.ABSENT },
        { id: '5', status: AttendanceStatus.ABSENT },
      ] as any[];

      mockAttendanceRepo.findByStudentAndSubject.mockResolvedValue(mockHistory);

      const analytics = await service.getAttendanceAnalytics('stud-1', 'sub-1', 80);

      expect(analytics.attendancePercentage).toBe(60);
      expect(analytics.meetsTarget).toBe(false);
      expect(analytics.classesRequiredToTarget).toBe(5);
    });
  });
});
