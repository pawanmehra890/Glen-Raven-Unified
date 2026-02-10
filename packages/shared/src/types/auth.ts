import { User } from './user';

// Login Types
export interface LoginPayload {
  email: string;
  password: string;
}

export interface LoginResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
  expiresAt: number;
}

// Logout Types
export interface LogoutPayload {}

export interface LogoutResponse {}

// Refresh Token Types
export interface RefreshTokenPayload {}

export interface RefreshTokenResponse {}

// Forgot Password Types
export interface ForgotPasswordPayload {}

export interface ForgotPasswordResponse {}

// Reset Password Types
export interface ResetPasswordPayload {}

export interface ResetPasswordResponse {}
