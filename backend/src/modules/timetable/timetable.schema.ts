import { z } from 'zod';
import { DayOfWeek } from '@prisma/client';

export const createTimetableEntrySchema = z.object({
  body: z.object({
    semesterId: z.string({ required_error: 'Semester ID is required' }).uuid('Invalid Semester ID format'),
    subjectId: z.string({ required_error: 'Subject ID is required' }).uuid('Invalid Subject ID format'),
    dayOfWeek: z.nativeEnum(DayOfWeek, { required_error: 'Day of week is required' }),
    timeSlot: z.string({ required_error: 'Time slot is required' }).min(1, 'Time slot cannot be empty'),
    classroom: z.string({ required_error: 'Classroom is required' }).min(1, 'Classroom cannot be empty'),
    facultyName: z.string({ required_error: 'Faculty name is required' }).min(1, 'Faculty name cannot be empty'),
  }),
});

export const updateTimetableEntrySchema = z.object({
  body: z.object({
    semesterId: z.string().uuid('Invalid Semester ID format').optional(),
    subjectId: z.string().uuid('Invalid Subject ID format').optional(),
    dayOfWeek: z.nativeEnum(DayOfWeek).optional(),
    timeSlot: z.string().min(1, 'Time slot cannot be empty').optional(),
    classroom: z.string().min(1, 'Classroom cannot be empty').optional(),
    facultyName: z.string().min(1, 'Faculty name cannot be empty').optional(),
  }),
});
