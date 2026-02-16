import { User } from './user';

// ---------------------------------------------------------------------------
// Web Login
// ---------------------------------------------------------------------------
export interface WebLoginPayload {
  LoginID: string;
  Password: string;
}

export interface WebLoginResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
  expiresAt: number;
}

// ---------------------------------------------------------------------------
// Mobile Login
// ---------------------------------------------------------------------------
export interface MobileLoginPayload {
  logonId: string;
  logonPassword: string;
}

export interface MobileLoginResponse {
  WCToken: string;
  userId: string;
  WCTrustedToken?: string;
  personalizationID?: string;
}

// ---------------------------------------------------------------------------
// Shared (auth store format - both platforms map to this)
// ---------------------------------------------------------------------------
export type LoginResponse = WebLoginResponse;

// ---------------------------------------------------------------------------
// Web Logout
// ---------------------------------------------------------------------------
export interface WebLogoutPayload {
  UserId: string;
  SessionId: string;
}

export interface WebLogoutResponse {}

// ---------------------------------------------------------------------------
// Mobile Logout
// ---------------------------------------------------------------------------
export interface LogoutRequest {
  WCTrustedToken: string;
}

export interface LogoutResponse {}

export interface MobileLogoutPayload {
  userId?: string;
  WCToken?: string;
}

export interface MobileLogoutResponse {}

// Refresh Token Types
export interface RefreshTokenPayload {}

export interface RefreshTokenResponse {}

// Forgot Password Types
export interface ForgotPasswordPayload {}

export interface ForgotPasswordResponse {}

// Reset Password Types
export interface ResetPasswordPayload {}

export interface ResetPasswordResponse {}
