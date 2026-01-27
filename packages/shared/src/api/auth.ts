import { apiClient } from './index';
import type { LoginFormData } from '../schemas';

export interface AuthResponse {
  user: {
    id: string;
    email: string;
    name?: string;
  };
  accessToken: string;
  refreshToken: string;
}

/**
 * Login with email and password
 */
export async function loginUser(
  credentials: LoginFormData
): Promise<AuthResponse> {
  const { data } = await apiClient.post<AuthResponse>('/auth/login', {
    email: credentials.email,
    password: credentials.password,
  });

  return data;
}

/**
 * Logout current user
 */
export async function logoutUser(): Promise<void> {
  await apiClient.post<void>('/auth/logout');
}

/**
 * Refresh access token
 */
export async function refreshToken(
  refreshToken: string
): Promise<AuthResponse> {
  const { data } = await apiClient.post<AuthResponse>('/auth/refresh', {
    refreshToken,
  });

  return data;
}

/**
 * Request password reset
 */
export async function forgotPassword(email: string): Promise<void> {
  await apiClient.post<void>('/auth/forgot-password', { email });
}

/**
 * Reset password with token
 */
export async function resetPassword(
  token: string,
  newPassword: string
): Promise<void> {
  await apiClient.post<void>('/auth/reset-password', { token, newPassword });
}
