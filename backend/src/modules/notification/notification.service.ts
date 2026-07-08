import { NotificationRepository } from './notification.repository';

export class NotificationService {
  private repo = new NotificationRepository();

  async getNotifications(userId: string) {
    return this.repo.getNotifications(userId);
  }

  async markRead(id: string, userId: string) {
    return this.repo.markRead(id, userId);
  }

  async markAllRead(userId: string) {
    return this.repo.markAllRead(userId);
  }

  async deleteNotification(id: string, userId: string) {
    return this.repo.deleteNotification(id, userId);
  }

  async getUnreadCount(userId: string) {
    return this.repo.getUnreadCount(userId);
  }

  async createNotification(userId: string, title: string, message: string, type?: string) {
    return this.repo.createNotification(userId, title, message, type);
  }
}
