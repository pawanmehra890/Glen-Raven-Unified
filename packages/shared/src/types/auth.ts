import { User } from './user';

// ---------------------------------------------------------------------------
// Web Login – BFF/LoginPage contract
// Request: POST with Authorization: Bearer <env_token>, body = flat { LoginID, Password, Timeout }.
// Response: Flat object with UserToken, LoginID, UserName, User_key, etc.
// ---------------------------------------------------------------------------

/**
 * Web Login request payload – exact body sent to BFF/LoginPage (flat).
 * Headers: Accept: application/json, Content-Type: application/json, Authorization: Bearer <env_token>
 */
export interface WebLoginPayload {
  LoginID: string;
  Password: string;
  Timeout: string;
}

/**
 * Web Login API response – flat structure from BFF/LoginPage.
 */
export interface WebLoginResponse {
  LongDesc?: string;
  LocaleCode?: string;
  ImageFile?: string;
  UserName?: string;
  LoginID: string;
  Preference_Key?: string;
  UserGroupID?: string;
  UserGroup_Name?: string;
  ContactAddress_Key?: string;
  UserGroup_Description?: string;
  BillingAddress_Key?: string;
  Note_Key?: string;
  ActivateFlag?: string;
  Business_Key?: string;
  User_key?: string;
  PWDLastChangedOn?: string;
  OrganizationCode?: string;
  UserGroup_Key?: string;
  UserType?: string;
  Password?: string;
  UserToken: string;
}

/**
 * Processed login result – mapped from WebLoginResponse for auth store and app use.
 * This is what setAuth() receives and what useWebLogin onSuccess returns.
 */
export interface ProcessedLoginResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
  expiresAt: number;
  userToken?: string;
  loginId?: string;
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
export type LoginResponse = ProcessedLoginResponse;

// ---------------------------------------------------------------------------
// Web Logout – BFF/Logout (GRBFFRegisterLogout) contract
// ---------------------------------------------------------------------------

/**
 * Web Logout request payload – exact structure sent to BFF/Logout.
 * Headers: Content-Type: application/json, Authorization: Bearer <env_token>
 */
export interface WebLogoutPayload {
  API: {
    FlowName: 'GRBFFRegisterLogout';
    Input: {
      registerLogout: {
        SessionId: string;
        UserId: string;
      };
    };
  };
}

/**
 * Web Logout API response – raw structure from BFF/Logout.
 */
export interface WebLogoutResponse {
  API: {
    Output: Record<string, unknown>;
    Name: string;
  };
}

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
  resetPassword: string;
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
