import { z } from 'zod';
import { AnnouncementPriority } from '@prisma/client';

export const createAnnouncementSchema = z.object({
  body: z.object({
    title: z.string({ required_error: 'Title is required' }).min(1, 'Title cannot be empty'),
    content: z.string({ required_error: 'Content is required' }).min(1, 'Content cannot be empty'),
    expiryDate: z.string().datetime({ precision: 3 }).or(z.string().date()).optional(),
    priority: z.nativeEnum(AnnouncementPriority).optional(),
    category: z.string().optional(),
  }),
});

export const updateAnnouncementSchema = z.object({
  body: z.object({
    title: z.string().min(1, 'Title cannot be empty').optional(),
    content: z.string().min(1, 'Content cannot be empty').optional(),
    expiryDate: z.string().datetime({ precision: 3 }).or(z.string().date()).optional(),
    priority: z.nativeEnum(AnnouncementPriority).optional(),
    category: z.string().optional(),
  }),
});
