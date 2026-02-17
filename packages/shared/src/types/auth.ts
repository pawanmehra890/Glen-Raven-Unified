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


//mob
export interface ForgotPasswordMobilePayload {
  resetPassword: string,
  challengeAnswer: string; // API contract says "-" for now
  logonId: string; // email
}

export interface ForgotPasswordMobileResponse {
  userId: string;
}


// TODO: change the resonse when we have it 
export interface ResetPasswordMobilePayload {
  resetPassword: string; // "true"
  challengeAnswer: string; // "-"
  logonId: string; // email
  logonPassword: string; // new password
  xcred_logonPasswordVerify: string; // confirm password
  xcred_validationCode: string; // hardcoded for now
}

// API response shape may vary; keep flexible for integration
export type ResetPasswordMobileResponse = Record<string, any>;