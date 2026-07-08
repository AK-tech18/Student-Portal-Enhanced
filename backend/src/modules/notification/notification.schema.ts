import { z } from 'zod';

export const markReadSchema = z.object({
  params: z.object({
    id: z.string({ required_error: 'Notification ID is required' }).uuid('Invalid notification ID format'),
  }),
});

export const deleteNotificationSchema = z.object({
  params: z.object({
    id: z.string({ required_error: 'Notification ID is required' }).uuid('Invalid notification ID format'),
  }),
});
