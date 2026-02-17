import { API_ENDPOINTS } from '../constants';
import * as AuthTypes from '../types/auth';
import type { UserRole } from '../types';
import { apiClient } from './index';

/** Use mock data for login until API is ready */
const USE_LOGIN_MOCK = true;

/** Use mock logout for web until API is ready */
const USE_LOGOUT_MOCK = true;

// Mock users for testing
const mockUsers: Array<{
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
}> = [
  {
    id: '1',
    email: 'call-center@acuver.com',
    firstName: 'Call Center',
    lastName: 'User',
    role: 'call-center',
  },
  {
    id: '2',
    email: 'inventory-control@acuver.com',
    firstName: 'Inventory Control',
    lastName: 'User',
    role: 'inventory-control',
  },
  {
    id: '3',
    email: 'planning@acuver.com',
    firstName: 'Planning',
    lastName: 'User',
    role: 'planning',
  },
  {
    id: '4',
    email: 'credit-control@acuver.com',
    firstName: 'Credit Control',
    lastName: 'User',
    role: 'credit-control',
  },
  {
    id: '5',
    email: 'inside-sales@acuver.com',
    firstName: 'Inside Sales',
    lastName: 'User',
    role: 'inside-sales',
  },
  {
    id: '6',
    email: 'it-team@acuver.com',
    firstName: 'IT Team',
    lastName: 'User',
    role: 'it-team',
  },
];

/**
 * Web login
 */
export const web_login = async (
  payload: AuthTypes.WebLoginPayload
): Promise<AuthTypes.WebLoginResponse> => {
  if (USE_LOGIN_MOCK) {
    // Mock login for testing purposes
    console.log('🔵 Mock Login - Input:', payload.LoginID);

    // Simulate API delay for testing (1 second)
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Find user by email
    const user = mockUsers.find(u => u.email === payload.LoginID);

    if (!user) {
      throw new Error('Invalid email or credentials');
    }

    console.log('🔵 Mock Login - User Found:', user.firstName);

    // Static mock response for testing
    return {
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
        avatar: undefined,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      accessToken: `mock-access-token-${user.id}`,
      refreshToken: `mock-refresh-token-${user.id}`,
      expiresAt: Date.now() + 3600000, // 1 hour from now
    };
  }

  try {
    const { data } = await apiClient.post<AuthTypes.WebLoginResponse>(
      API_ENDPOINTS.AUTH.LOGIN,
      payload
    );
    return data;
  } catch (error: any) {
    console.error('Login failed:', error);
    throw new Error(
      error.response?.data?.message || 'Login failed. Please try again.'
    );
  }
};

/**
 * Web logout
 */
export const web_logout = async (
  payload: AuthTypes.WebLogoutPayload
): Promise<AuthTypes.WebLogoutResponse> => {
  if (USE_LOGOUT_MOCK) {
    console.log('🔵 Mock Logout - UserId:', payload.UserId);
    await new Promise(resolve => setTimeout(resolve, 300));
    return {};
  }

  try {
    const { data } = await apiClient.post<AuthTypes.WebLogoutResponse>(
      API_ENDPOINTS.AUTH.LOGOUT,
      payload
    );
    return data ?? {};
  } catch (error) {
    console.error('Logout failed:', error);
    throw error;
  }
};

/**
 * Refresh authentication token
 * @param payload - The refresh token payload
 * @returns The new token response
 */
export const refreshToken = async (
  payload: AuthTypes.RefreshTokenPayload
): Promise<AuthTypes.RefreshTokenResponse> => {
  const { data } = await apiClient.post<AuthTypes.RefreshTokenResponse>(
    API_ENDPOINTS.AUTH.REFRESH_TOKEN,
    payload
  );
  return data;
};

/**
 * Forgot password - sends reset link
 * @param payload - The forgot password payload with email
 * @returns The forgot password response
 */
export const forgotPassword = async (
  payload: AuthTypes.ForgotPasswordPayload
): Promise<AuthTypes.ForgotPasswordResponse> => {
  const { data } = await apiClient.post<AuthTypes.ForgotPasswordResponse>(
    API_ENDPOINTS.AUTH.FORGOT_PASSWORD,
    payload
  );
  return data;
};

/**
 * Reset password with token
 * @param payload - The reset password payload
 * @returns The reset password response
 */
export const resetPassword = async (
  payload: AuthTypes.ResetPasswordPayload
): Promise<AuthTypes.ResetPasswordResponse> => {
  const { data } = await apiClient.post<AuthTypes.ResetPasswordResponse>(
    API_ENDPOINTS.AUTH.RESET_PASSWORD,
    payload
  );
  return data;
};

/**
 * User Mobile login
 * @param  mobile payload - The login credentials (LoginID and Password)
 * @returns The login response with user details and token
 */

export const mob_login = async (
  payload: AuthTypes.MobileLoginPayload
): Promise<AuthTypes.MobileLoginResponse> => {
  try {
    const { data } = await apiClient.post<AuthTypes.MobileLoginResponse>(
      API_ENDPOINTS.MOBILE_AUTH.MOB_LOGIN,
      payload
    );
    return data;
  } catch (error: any) {
    const responseData = error.response?.data;
    const serverMessage =
      typeof responseData === 'object'
        ? (responseData?.message ??
          responseData?.error ??
          JSON.stringify(responseData))
        : String(responseData ?? '');
    console.error(
      'Mobile login failed:',
      error.response?.status,
      serverMessage
    );
    throw new Error(
      serverMessage || error.message || 'Login failed. Please try again.'
    );
  }
};


export const mob_login_with_guest_user = async (
): Promise<AuthTypes.MobileLoginResponse> => {
  try {
    const { data } = await apiClient.post<AuthTypes.MobileLoginResponse>(
      API_ENDPOINTS.MOBILE_AUTH.MOB_LOGIN_WITH_GUEST_USER,
      {}
    );
    console.log('Mobile login with guest user successful:', data);
    return data;
  } catch (error: any) {
    const responseData = error.response?.data;
    const serverMessage =
      typeof responseData === 'object'
        ? responseData?.message ?? responseData?.error ?? JSON.stringify(responseData)
        : String(responseData ?? '');
    console.error('Mobile login with guest failed:', error.response?.status, serverMessage);
    throw new Error(
      serverMessage || error.message || 'Guest login failed. Please try again.'
    );
  }
};

export const forgotPasswordMobile = async (
  payload: AuthTypes.ForgotPasswordMobilePayload
): Promise<AuthTypes.ForgotPasswordMobileResponse> => {
  try {
    const { data } =
      await apiClient.post<AuthTypes.ForgotPasswordMobileResponse>(
        API_ENDPOINTS.MOBILE_AUTH.FORGOT_PASSWORD_MOBILE,
        payload
      );
    return data;
  } catch (error: any) {
    const responseData = error.response?.data;
    const serverMessage =
      typeof responseData === 'object'
        ? responseData?.message ?? responseData?.error ?? JSON.stringify(responseData)
        : String(responseData ?? '');
    console.error('ForgotPasswordMobile failed:', error.response?.status, serverMessage);
    throw new Error(
      serverMessage || error.message || 'Forgot password failed. Please try again.'
    );
  }
};

/**
 * Mobile logout (authenticated user)
 * POST /mobile/LogoutPage
 * Requires: Authorization Bearer (env token), Body: { WCTrustedToken }
 */
export const mob_logout = async (
  payload: AuthTypes.LogoutRequest
): Promise<AuthTypes.LogoutResponse> => {
  try {
    const { data } = await apiClient.post<AuthTypes.LogoutResponse>(
      API_ENDPOINTS.MOBILE_AUTH.MOB_LOGOUT,
      payload
    );
    console.log('Mobile logout successful');
    return data ?? {};
  } catch (error: any) {
    const responseData = error.response?.data;
    const serverMessage =
      typeof responseData === 'object'
        ? responseData?.message ?? responseData?.error ?? JSON.stringify(responseData)
        : String(responseData ?? '');
    console.error('Mobile logout failed:', error.response?.status, serverMessage);
    throw new Error(
      serverMessage || error.message || 'Logout failed. Please try again.'
    );
  }
};

/**
 * Mobile logout (guest user)
 * POST /mobile/LogoutPage/guest
 * Requires: Authorization Bearer (env token), Body: { WCTrustedToken }
 */
export const mob_logout_guest = async (
  payload: AuthTypes.LogoutRequest
): Promise<AuthTypes.LogoutResponse> => {
  try {
    const { data } = await apiClient.post<AuthTypes.LogoutResponse>(
      API_ENDPOINTS.MOBILE_AUTH.MOB_LOGOUT_WITH_GUEST_USER,
      payload
    );
    console.log('Mobile logout guest successful');
    return data ?? {};
  } catch (error: any) {
    const responseData = error.response?.data;
    const serverMessage =
      typeof responseData === 'object'
        ? responseData?.message ?? responseData?.error ?? JSON.stringify(responseData)
        : String(responseData ?? '');
    console.error(
      'Mobile logout guest failed:',
      error.response?.status,
      serverMessage
    );
    throw new Error(
      serverMessage || error.message || 'Guest logout failed. Please try again.'
    );
  }
};




export const resetPasswordMobile = async (
  payload: AuthTypes.ResetPasswordMobilePayload
): Promise<AuthTypes.ResetPasswordMobileResponse> => {
  try {
    const { data } = await apiClient.post<AuthTypes.ResetPasswordMobileResponse>(
      API_ENDPOINTS.MOBILE_AUTH.RESET_PASSWORD,
      payload
    );
    return data;
  } catch (error: any) {
    const responseData = error.response?.data;
    const serverMessage =
      typeof responseData === 'object'
        ? responseData?.message ?? responseData?.error ?? JSON.stringify(responseData)
        : String(responseData ?? '');
    console.error(
      'ResetPasswordMobile failed:',
      error.response?.status,
      serverMessage
    );
    throw new Error(
      serverMessage || error.message || 'Reset password failed. Please try again.'
    );
  }
};