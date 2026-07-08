import { z } from 'zod';
import { ExamType } from '@prisma/client';

export const uploadPYQSchema = z.object({
  body: z.object({
    title: z.string({ required_error: 'Title is required' }).min(1, 'Title cannot be empty'),
    subjectId: z.string({ required_error: 'Subject ID is required' }).uuid('Invalid Subject ID format'),
    semesterId: z.string({ required_error: 'Semester ID is required' }).uuid('Invalid Semester ID format'),
    year: z.number({ required_error: 'Year is required' }).int().positive(),
    examType: z.nativeEnum(ExamType, { required_error: 'Exam type is required' }),
    fileUrl: z.string({ required_error: 'File URL is required' }).url('Invalid file URL format'),
  }),
});

export const updatePYQSchema = z.object({
  body: z.object({
    title: z.string().min(1, 'Title cannot be empty').optional(),
    subjectId: z.string().uuid('Invalid Subject ID format').optional(),
    semesterId: z.string().uuid('Invalid Semester ID format').optional(),
    year: z.number().int().positive().optional(),
    examType: z.nativeEnum(ExamType).optional(),
    fileUrl: z.string().url('Invalid file URL format').optional(),
  }),
});
