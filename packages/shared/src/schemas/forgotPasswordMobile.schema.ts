import { z } from 'zod';

/**
 * Mobile Forgot Password payload schema
 * Matches API payload for /mobile/ForgetPassword
 *
 * {
 *   "resetPassword": "true",
 *   "challengeAnswer": "-",
 *   "logonId": "c2418471153@test.tld"
 * }
 */
export const forgotPasswordMobileSchema = z.object({
  resetPassword: z.string().min(1, 'resetPassword is required'),
  challengeAnswer: z.string().min(1, 'challengeAnswer is required'),
  logonId: z
    .string()
    .min(1, 'Email is required')
    .trim()
    .email('Invalid email address'),
});

export type ForgotPasswordMobileFormData = z.infer<
  typeof forgotPasswordMobileSchema
>;
