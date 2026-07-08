import { AIService } from './ai.service';
import prisma from '../../config/db';

jest.mock('../../config/db', () => ({
  __esModule: true,
  default: {
    aILog: {
      create: jest.fn(),
      findMany: jest.fn(),
    },
  },
}));

describe('AIService', () => {
  let aiService: AIService;

  beforeEach(() => {
    jest.clearAllMocks();
    aiService = new AIService();
  });

  describe('analyzePyqs', () => {
    it('should return parsed JSON response for pyqs analysis', async () => {
      (prisma.aILog.create as jest.Mock).mockResolvedValue({ id: 'log-id' });

      const response = await aiService.analyzePyqs('user-id', ['tree.pdf']);
      
      expect(response).toBeDefined();
      expect(response.analysis[0].subject).toBe('Trees');
      expect(prisma.aILog.create).toHaveBeenCalledTimes(1);
    });
  });

  describe('chat', () => {
    it('should generate conversational AI response', async () => {
      (prisma.aILog.create as jest.Mock).mockResolvedValue({ id: 'log-id' });

      const response = await aiService.chat('user-id', 'Hello, help me study', []);
      expect(response).toContain('advisor');
      expect(prisma.aILog.create).toHaveBeenCalledTimes(1);
    });
  });

  describe('generateStudyPlan', () => {
    it('should generate a study plan', async () => {
      (prisma.aILog.create as jest.Mock).mockResolvedValue({ id: 'log-id' });

      const plan = await aiService.generateStudyPlan('user-id', [], ['Math'], ['CS']);
      expect(plan).toContain('Study Plan');
      expect(prisma.aILog.create).toHaveBeenCalledTimes(1);
    });
  });

  describe('getLogs', () => {
    it('should retrieve AI logs for user', async () => {
      const mockLogs = [{ id: 'log-1', feature: 'chat' }];
      (prisma.aILog.findMany as jest.Mock).mockResolvedValue(mockLogs);

      const logs = await aiService.getLogs('user-id');
      expect(logs).toEqual(mockLogs);
      expect(prisma.aILog.findMany).toHaveBeenCalledWith({
        where: { userId: 'user-id' },
        orderBy: { createdAt: 'desc' },
      });
    });
  });
});
