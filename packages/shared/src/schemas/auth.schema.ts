import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .max(100, 'Password must not exceed 100 characters'),
  rememberMe: z.boolean().optional().default(false),
});

export const webLoginSchema = loginSchema.extend({
  agree: z
    .boolean()
    .refine(val => val === true, 'You must agree to the terms and conditions'),
});

export type LoginFormData = z.infer<typeof loginSchema> & { agree?: boolean };


