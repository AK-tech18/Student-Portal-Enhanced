import { z } from 'zod';

export const uploadNoteSchema = z.object({
  body: z.object({
    title: z.string({ required_error: 'Title is required' }).min(1, 'Title cannot be empty'),
    description: z.string().optional(),
    subjectId: z.string({ required_error: 'Subject ID is required' }).uuid('Invalid Subject ID format'),
    semesterId: z.string({ required_error: 'Semester ID is required' }).uuid('Invalid Semester ID format'),
    branch: z.string().optional(),
    fileUrl: z.string({ required_error: 'File URL is required' }).url('Invalid file URL format'),
    fileType: z.string({ required_error: 'File type is required' }).min(1, 'File type cannot be empty'),
    fileSize: z.number({ required_error: 'File size is required' }).int().positive('File size must be positive'),
  }),
});

export const updateNoteSchema = z.object({
  body: z.object({
    title: z.string().min(1, 'Title cannot be empty').optional(),
    description: z.string().optional(),
    subjectId: z.string().uuid('Invalid Subject ID format').optional(),
    semesterId: z.string().uuid('Invalid Semester ID format').optional(),
    branch: z.string().optional(),
    fileUrl: z.string().url('Invalid file URL format').optional(),
    fileType: z.string().min(1, 'File type cannot be empty').optional(),
    fileSize: z.number().int().positive('File size must be positive').optional(),
  }),
});
