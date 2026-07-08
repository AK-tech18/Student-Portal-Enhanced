import { z } from 'zod';
import { GoalStatus } from '@prisma/client';

export const createGoalSchema = z.object({
  body: z.object({
    studentId: z.string({ required_error: 'Student ID is required' }).uuid('Invalid Student ID format'),
    title: z.string({ required_error: 'Title is required' }).min(1, 'Title cannot be empty'),
    description: z.string().optional(),
    targetDate: z.string().datetime({ precision: 3 }).or(z.string().date()).optional(),
    status: z.nativeEnum(GoalStatus).optional(),
    targetGpa: z.number().min(0.0).max(4.0).optional(),
    dreamCompany: z.string().optional(),
    placementYear: z.number().int().positive().optional(),
    preferredStudyHours: z.number().positive().optional(),
    weakSubjects: z.array(z.string()).optional(),
    strongSubjects: z.array(z.string()).optional(),
    dailyStudyGoal: z.string().optional(),
  }),
});

export const updateGoalSchema = z.object({
  body: z.object({
    title: z.string().min(1, 'Title cannot be empty').optional(),
    description: z.string().optional(),
    targetDate: z.string().datetime({ precision: 3 }).or(z.string().date()).optional(),
    status: z.nativeEnum(GoalStatus).optional(),
    targetGpa: z.number().min(0.0).max(4.0).optional(),
    dreamCompany: z.string().optional(),
    placementYear: z.number().int().positive().optional(),
    preferredStudyHours: z.number().positive().optional(),
    weakSubjects: z.array(z.string()).optional(),
    strongSubjects: z.array(z.string()).optional(),
    dailyStudyGoal: z.string().optional(),
  }),
});
