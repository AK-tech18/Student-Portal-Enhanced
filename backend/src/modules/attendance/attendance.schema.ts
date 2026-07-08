import { z } from 'zod';
import { AttendanceStatus } from '@prisma/client';

export const recordAttendanceSchema = z.object({
  body: z.object({
    studentId: z.string({ required_error: 'Student ID is required' }).uuid('Invalid Student ID format'),
    subjectId: z.string({ required_error: 'Subject ID is required' }).uuid('Invalid Subject ID format'),
    date: z.string({ required_error: 'Date is required' }).datetime({ precision: 3 }).or(z.string().date()),
    status: z.nativeEnum(AttendanceStatus, { required_error: 'Attendance status is required' }),
    remarks: z.string().optional(),
  }),
});

export const updateAttendanceSchema = z.object({
  body: z.object({
    status: z.nativeEnum(AttendanceStatus).optional(),
    remarks: z.string().optional(),
  }),
});
