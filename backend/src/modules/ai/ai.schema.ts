import { z } from 'zod';

export const analyzePyqsSchema = z.object({
  body: z.object({
    files: z.array(z.string()).min(1, 'At least one file must be specified'),
  }),
});

export const chatSchema = z.object({
  body: z.object({
    message: z.string({ required_error: 'Message is required' }).min(1, 'Message cannot be empty'),
    history: z
      .array(
        z.object({
          role: z.enum(['user', 'assistant']),
          content: z.string(),
        })
      )
      .optional(),
  }),
});

export const studyPlanSchema = z.object({
  body: z.object({
    goals: z.array(z.any()).optional(),
    weakSubjects: z.array(z.string()).optional(),
    strongSubjects: z.array(z.string()).optional(),
  }),
});
