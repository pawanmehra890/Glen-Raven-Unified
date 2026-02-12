import { z } from 'zod';

// ---------------------------------------------------------------------------
// Web Login (apps/web login page)
// LoginID, Password, agree (terms checkbox)
// ---------------------------------------------------------------------------

export const webLoginSchema = z.object({
  LoginID: z.string().min(1, 'Login ID is required').trim(),
  Password: z
    .string()
    .min(1, 'Password is required')
    .max(100, 'Password must not exceed 100 characters'),
  agree: z
    .boolean()
    .refine(val => val === true, 'You must agree to the terms and conditions'),
});

export type WebLoginFormData = z.infer<typeof webLoginSchema>;

// ---------------------------------------------------------------------------
// Mobile Login (apps/mobile login screen)
// logonId, logonPassword, rememberMe
// ---------------------------------------------------------------------------

export const mobileLoginSchema = z.object({
  logonId: z.string().min(1, 'Login ID is required').trim(),
  logonPassword: z
    .string()
    .min(1, 'Password is required')
    .max(100, 'Password must not exceed 100 characters'),
  rememberMe: z.boolean().optional().default(false),
});

export type MobileLoginFormData = z.infer<typeof mobileLoginSchema>;

// ---------------------------------------------------------------------------
// Web Logout (matches WebLogoutPayload)
// ---------------------------------------------------------------------------

export const webLogoutSchema = z.object({
  UserId: z.string().min(1, 'User ID is required'),
  SessionId: z.string().min(1, 'Session ID is required'),
});
