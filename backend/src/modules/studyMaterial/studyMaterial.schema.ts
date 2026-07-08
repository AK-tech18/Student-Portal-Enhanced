import { z } from 'zod';
import { StudyMaterialCategory } from '@prisma/client';

export const uploadMaterialSchema = z.object({
  body: z.object({
    title: z.string({ required_error: 'Title is required' }).min(1, 'Title cannot be empty'),
    description: z.string().optional(),
    category: z.nativeEnum(StudyMaterialCategory, { required_error: 'Category is required' }),
    subjectId: z.string({ required_error: 'Subject ID is required' }).uuid('Invalid Subject ID format'),
    semesterId: z.string({ required_error: 'Semester ID is required' }).uuid('Invalid Semester ID format'),
    fileUrl: z.string({ required_error: 'File URL is required' }).url('Invalid file URL format'),
    fileSize: z.number({ required_error: 'File size is required' }).int().positive('File size must be positive'),
  }),
});

export const updateMaterialSchema = z.object({
  body: z.object({
    title: z.string().min(1, 'Title cannot be empty').optional(),
    description: z.string().optional(),
    category: z.nativeEnum(StudyMaterialCategory).optional(),
    subjectId: z.string().uuid('Invalid Subject ID format').optional(),
    semesterId: z.string().uuid('Invalid Semester ID format').optional(),
    fileUrl: z.string().url('Invalid file URL format').optional(),
    fileSize: z.number().int().positive('File size must be positive').optional(),
  }),
});
