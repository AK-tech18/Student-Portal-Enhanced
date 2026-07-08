import { NotificationService } from './notification.service';
import prisma from '../../config/db';

jest.mock('../../config/db', () => ({
  __esModule: true,
  default: {
    notification: {
      findMany: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
      count: jest.fn(),
      create: jest.fn(),
    },
  },
}));

describe('NotificationService', () => {
  let service: NotificationService;

  beforeEach(() => {
    jest.clearAllMocks();
    service = new NotificationService();
  });

  it('should create and retrieve notifications', async () => {
    const mockNotif = { id: 'uuid', userId: 'user-uuid', title: 'Test', message: 'Hello' };
    (prisma.notification.create as jest.Mock).mockResolvedValue(mockNotif);
    (prisma.notification.findMany as jest.Mock).mockResolvedValue([mockNotif]);

    const created = await service.createNotification('user-uuid', 'Test', 'Hello');
    expect(created).toEqual(mockNotif);

    const list = await service.getNotifications('user-uuid');
    expect(list).toEqual([mockNotif]);
  });

  it('should mark notifications as read and delete them', async () => {
    (prisma.notification.update as jest.Mock).mockResolvedValue({ id: 'uuid', isRead: true });
    (prisma.notification.delete as jest.Mock).mockResolvedValue({ id: 'uuid' });

    const updated = await service.markRead('uuid', 'user-uuid');
    expect(updated.isRead).toBe(true);

    await expect(service.deleteNotification('uuid', 'user-uuid')).resolves.not.toThrow();
  });
});
