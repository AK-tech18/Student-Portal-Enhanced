import { AdminService } from './admin.service';
import prisma from '../../config/db';

jest.mock('../../config/db', () => ({
  __esModule: true,
  default: {
    user: {
      count: jest.fn(),
      findMany: jest.fn(),
    },
    academicGoal: {
      findMany: jest.fn(),
    },
    aILog: {
      aggregate: jest.fn(),
    },
    attendance: {
      count: jest.fn(),
    },
    note: {
      aggregate: jest.fn(),
    },
    studyMaterial: {
      aggregate: jest.fn(),
    },
  },
}));

describe('AdminService', () => {
  let service: AdminService;

  beforeEach(() => {
    jest.clearAllMocks();
    service = new AdminService();
  });

  it('should retrieve general analytics successfully', async () => {
    (prisma.user.count as jest.Mock).mockResolvedValue(10);
    (prisma.user.findMany as jest.Mock).mockResolvedValue([]);
    (prisma.academicGoal.findMany as jest.Mock).mockResolvedValue([]);
    (prisma.aILog.aggregate as jest.Mock).mockResolvedValue({
      _sum: {},
      _avg: {},
      _count: { id: 0 },
    });
    (prisma.attendance.count as jest.Mock).mockResolvedValue(0);
    (prisma.note.aggregate as jest.Mock).mockResolvedValue({ _sum: {} });
    (prisma.studyMaterial.aggregate as jest.Mock).mockResolvedValue({ _sum: {} });

    const analytics = await service.getGeneralAnalytics();
    expect(analytics).toBeDefined();
    expect(analytics.users.total).toBe(10);
  });
});
