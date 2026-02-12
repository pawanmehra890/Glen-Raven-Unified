import { z } from 'zod';

// Schema for API login (using LoginID and Password)
export const loginSchema = z.object({
  LoginID: z.string().min(1, 'Login ID is required'),
  Password: z
    .string()
    .min(1, 'Password is required')
    .max(100, 'Password must not exceed 100 characters'),
  rememberMe: z.boolean().optional().default(false),
});

export const loginMobileSchema = z.object({
  logonId: z.string().min(1, 'Login ID is required'),
  logonPassword: z
    .string()
    .min(1, 'Password is required')
    .max(100, 'Password must not exceed 100 characters'),
  rememberMe: z.boolean().optional().default(false),
});

export const webLoginSchema = loginSchema.extend({
  agree: z
    .boolean()
    .refine(val => val === true, 'You must agree to the terms and conditions'),
});
export const LoginMobileSchema = loginMobileSchema.extend({
  agree: z
    .boolean()
    .refine(val => val === true, 'You must agree to the terms and conditions'),
});

export type LoginFormData = z.infer<typeof loginSchema> & { agree?: boolean };
export type LoginMobileFormData = z.infer<typeof loginMobileSchema> & {
  agree?: boolean;
};

// For backward compatibility with forms using email/password
export const emailLoginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .max(100, 'Password must not exceed 100 characters'),
  rememberMe: z.boolean().optional().default(false),
});

export type EmailLoginFormData = z.infer<typeof emailLoginSchema>;
