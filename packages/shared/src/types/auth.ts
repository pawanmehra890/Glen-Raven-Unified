import { User } from './user';

// Login Types
export interface LoginPayload {
  LoginID: string;
  Password: string;
}

export interface LoginMobilePayload {
  logonId: string;
  logonPassword: string;
}

export interface LoginResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
  expiresAt: number;
}


// API Login Response (from backend)
export interface ApiLoginResponse {
  // Add the actual fields from your API response here
  // For now, we'll handle the transformation in the service
  [key: string]: any;
}

// Logout Types
export interface LogoutPayload {
  UserId: string;
  SessionId: string;
}

export interface LogoutResponse { }

// Refresh Token Types
export interface RefreshTokenPayload { }

export interface RefreshTokenResponse { }

// Forgot Password Types
export interface ForgotPasswordPayload { }

export interface ForgotPasswordResponse { }

// Reset Password Types
export interface ResetPasswordPayload { }

export interface ResetPasswordResponse { }





// mob api interface 

export interface LoginMobilePayload {
  logonId: string;
  logonPassword: string;
}


export interface LoginMobileResponse {
  WCToken: string;
  userId: string;
  WCTrustedToken: string;
  personalizationID: string;
}