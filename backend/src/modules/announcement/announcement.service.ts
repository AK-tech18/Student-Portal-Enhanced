import { AnnouncementRepository } from './announcement.repository';
import { AppError } from '../../common/utils/app-error';
import { Announcement, AnnouncementPriority } from '@prisma/client';

export class AnnouncementService {
  private announcementRepository = new AnnouncementRepository();

  async createAnnouncement(data: {
    title: string;
    content: string;
    expiryDate?: Date;
    priority?: AnnouncementPriority;
    category?: string;
    uploadedById: string;
  }): Promise<Announcement> {
    if (data.expiryDate && new Date(data.expiryDate) < new Date()) {
      throw new AppError('Expiry date cannot be in the past', 400);
    }

    return this.announcementRepository.create({
      title: data.title,
      content: data.content,
      expiryDate: data.expiryDate,
      priority: data.priority,
      category: data.category,
      uploadedBy: { connect: { id: data.uploadedById } },
    });
  }

  async getAnnouncementById(id: string): Promise<Announcement> {
    const announcement = await this.announcementRepository.findById(id);
    if (!announcement) {
      throw new AppError('Announcement not found', 404);
    }
    return announcement;
  }

  async updateAnnouncement(
    id: string,
    data: {
      title?: string;
      content?: string;
      expiryDate?: Date;
      priority?: AnnouncementPriority;
      category?: string;
    }
  ): Promise<Announcement> {
    await this.getAnnouncementById(id); // Throws 404 if not found

    if (data.expiryDate && new Date(data.expiryDate) < new Date()) {
      throw new AppError('Expiry date cannot be in the past', 400);
    }

    return this.announcementRepository.update(id, data);
  }

  async deleteAnnouncement(id: string): Promise<Announcement> {
    await this.getAnnouncementById(id); // Throws 404 if not found
    return this.announcementRepository.delete(id);
  }

  async getActiveAnnouncements(): Promise<Announcement[]> {
    return this.announcementRepository.findActive(new Date());
  }

  async getAllAnnouncements(): Promise<Announcement[]> {
    return this.announcementRepository.findAll();
  }
}
