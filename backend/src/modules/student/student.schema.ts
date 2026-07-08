import { z } from 'zod';

export const createStudentProfileSchema = z.object({
  body: z.object({
    userId: z.string({ required_error: 'User ID is required' }).uuid('Invalid User ID format'),
    rollNumber: z.string({ required_error: 'Roll number is required' }).min(1, 'Roll number cannot be empty'),
    dateOfBirth: z.string().datetime({ precision: 3 }).or(z.string().date()).optional(),
    photoUrl: z.string().url('Invalid URL format').optional().or(z.literal('')),
    department: z.string().min(1, 'Department cannot be empty').optional(),
    phoneNumber: z.string().optional(),
    address: z.string().optional(),
    batch: z.string().optional(),
  }),
});

export const updateStudentProfileSchema = z.object({
  body: z.object({
    rollNumber: z.string().min(1, 'Roll number cannot be empty').optional(),
    dateOfBirth: z.string().datetime({ precision: 3 }).or(z.string().date()).optional(),
    photoUrl: z.string().url('Invalid URL format').optional().or(z.literal('')).nullable().optional(),
    department: z.string().min(1, 'Department cannot be empty').optional(),
    phoneNumber: z.string().optional().nullable(),
    address: z.string().optional().nullable(),
    batch: z.string().optional().nullable(),
    bio: z.string().optional().nullable(),
    university: z.string().optional().nullable(),
    section: z.string().optional().nullable(),
    user: z.object({
      firstName: z.string().min(1, 'First name is required').optional(),
      lastName: z.string().min(1, 'Last name is required').optional(),
    }).optional(),
  }),
});

export const uploadPhotoSchema = z.object({
  body: z.object({
    photoUrl: z.string({ required_error: 'Photo URL is required' }).url('Invalid photo URL format'),
  }),
});
