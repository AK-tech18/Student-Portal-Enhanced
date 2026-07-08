import prisma from '../../config/db';

export class NotificationRepository {
  async getNotifications(userId: string) {
    return prisma.notification.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async markRead(id: string, userId: string) {
    return prisma.notification.update({
      where: { id, userId },
      data: { isRead: true },
    });
  }

  async markAllRead(userId: string) {
    return prisma.notification.updateMany({
      where: { userId, isRead: false },
      data: { isRead: true },
    });
  }

  async deleteNotification(id: string, userId: string) {
    return prisma.notification.delete({
      where: { id, userId },
    });
  }

  async getUnreadCount(userId: string) {
    return prisma.notification.count({
      where: { userId, isRead: false },
    });
  }

  async createNotification(userId: string, title: string, message: string, type = 'GENERAL') {
    return prisma.notification.create({
      data: {
        userId,
        title,
        message,
        type,
      },
    });
  }
}
