import { z } from 'zod';

export const createSemesterSchema = z.object({
  body: z.object({
    name: z.string({ required_error: 'Semester name is required' }).min(1, 'Semester name cannot be empty'),
    startDate: z.string({ required_error: 'Start date is required' }).datetime({ precision: 3 }).or(z.string().date()),
    endDate: z.string({ required_error: 'End date is required' }).datetime({ precision: 3 }).or(z.string().date()),
  }),
});

export const updateSemesterSchema = z.object({
  body: z.object({
    name: z.string().min(1, 'Semester name cannot be empty').optional(),
    startDate: z.string().datetime({ precision: 3 }).or(z.string().date()).optional(),
    endDate: z.string().datetime({ precision: 3 }).or(z.string().date()).optional(),
  }),
});
