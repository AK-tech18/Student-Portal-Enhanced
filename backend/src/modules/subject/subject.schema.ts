import { z } from 'zod';

export const createSubjectSchema = z.object({
  body: z.object({
    code: z.string({ required_error: 'Subject code is required' }).min(1, 'Subject code cannot be empty'),
    name: z.string({ required_error: 'Subject name is required' }).min(1, 'Subject name cannot be empty'),
    description: z.string().optional(),
    credits: z.number({ required_error: 'Credits count is required' }).int().positive('Credits must be a positive integer'),
    department: z.string().min(1, 'Department cannot be empty').optional(),
    semesterId: z.string({ required_error: 'Semester ID is required' }).uuid('Invalid Semester ID format'),
  }),
});

export const updateSubjectSchema = z.object({
  body: z.object({
    code: z.string().min(1, 'Subject code cannot be empty').optional(),
    name: z.string().min(1, 'Subject name cannot be empty').optional(),
    description: z.string().optional(),
    credits: z.number().int().positive('Credits must be a positive integer').optional(),
    department: z.string().min(1, 'Department cannot be empty').optional(),
    semesterId: z.string().uuid('Invalid Semester ID format').optional(),
  }),
});
