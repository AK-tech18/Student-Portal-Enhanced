import { z } from 'zod';

export const registerSchema = z.object({
  body: z.object({
    email: z.string({ required_error: 'Email is required' }).email('Invalid email address'),
    password: z.string({ required_error: 'Password is required' }).min(8, 'Password must be at least 8 characters long'),
    firstName: z.string({ required_error: 'First name is required' }).min(1, 'First name cannot be empty'),
    lastName: z.string({ required_error: 'Last name is required' }).min(1, 'Last name cannot be empty'),
    role: z.enum(['STUDENT', 'TEACHER', 'ADMIN']).optional(),
  }),
});

export const loginSchema = z.object({
  body: z.object({
    email: z.string({ required_error: 'Email is required' }).email('Invalid email address'),
    password: z.string({ required_error: 'Password is required' }).min(1, 'Password is required'),
    role: z.enum(['STUDENT', 'TEACHER', 'ADMIN']).optional(),
  }),
});

export const refreshSchema = z.object({
  body: z.object({
    refreshToken: z.string({ required_error: 'Refresh token is required' }).min(1, 'Refresh token is required'),
  }),
});

export const logoutSchema = z.object({
  body: z.object({
    refreshToken: z.string({ required_error: 'Refresh token is required' }).min(1, 'Refresh token is required'),
  }),
});

export const forgotPasswordSchema = z.object({
  body: z.object({
    email: z.string({ required_error: 'Email is required' }).email('Invalid email address'),
  }),
});

export const resetPasswordSchema = z.object({
  body: z.object({
    token: z.string({ required_error: 'Reset token is required' }).min(1, 'Reset token is required'),
    password: z.string({ required_error: 'New password is required' }).min(8, 'New password must be at least 8 characters long'),
  }),
});

export const changePasswordSchema = z.object({
  body: z.object({
    oldPassword: z.string({ required_error: 'Old password is required' }).min(1, 'Old password is required'),
    newPassword: z.string({ required_error: 'New password is required' }).min(8, 'New password must be at least 8 characters long'),
  }),
});

export const socialLoginSchema = z.object({
  body: z.object({
    provider: z.enum(['google', 'github', 'linkedin']),
    code: z.string({ required_error: 'Authorization code is required' }).min(1, 'Authorization code is required'),
  }),
});

