import { z } from 'zod';
import { EnrollmentStatus } from '@prisma/client';

export const createEnrollmentSchema = z.object({
  body: z.object({
    studentId: z.string({ required_error: 'Student ID is required' }).uuid('Invalid Student ID format'),
    subjectId: z.string({ required_error: 'Subject ID is required' }).uuid('Invalid Subject ID format'),
    semesterId: z.string({ required_error: 'Semester ID is required' }).uuid('Invalid Semester ID format'),
  }),
});

export const updateEnrollmentSchema = z.object({
  body: z.object({
    status: z.nativeEnum(EnrollmentStatus).optional(),
    grade: z.string().optional(),
  }),
});
