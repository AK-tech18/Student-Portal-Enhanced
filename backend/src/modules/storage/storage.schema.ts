import { z } from 'zod';

export const deleteFileSchema = z.object({
  params: z.object({
    key: z.string({ required_error: 'File key is required' }).min(1),
  }),
});

export const signedUrlSchema = z.object({
  params: z.object({
    key: z.string({ required_error: 'File key is required' }).min(1),
  }),
});
