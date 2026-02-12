import { API_ENDPOINTS } from '../constants';
import * as AuthTypes from '../types/auth';
import type { UserRole } from '../types';
import { apiClient } from './index';

/** Use mock data for login until API is ready */
const USE_LOGIN_MOCK = true;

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
 * User login
 * @param payload - The login credentials (LoginID and Password)
 * @returns The login response with user details and token
 */
export const login = async (
  payload: AuthTypes.LoginPayload | any
): Promise<AuthTypes.LoginResponse> => {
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

  // TODO: Uncomment when API is working
  try {
    // Extract only the required fields for the API (remove UI-only fields like agree, rememberMe)
    const apiPayload: AuthTypes.LoginPayload = {
      LoginID: payload.LoginID,
      Password: payload.Password,
    };

    console.log('🟢 Sending to Real API:', apiPayload);

    // Make the API call with LoginID and Password only
    const { data } = await apiClient.post<AuthTypes.ApiLoginResponse>(
      API_ENDPOINTS.AUTH.LOGIN,
      apiPayload
    );

    console.log('Login API Response:', data);

    // Transform the API response to match our internal LoginResponse format
    const transformedResponse: AuthTypes.LoginResponse = {
      user: {
        id: data.userId || data.id || '1',
        email: data.email || payload.LoginID,
        firstName: data.firstName || data.first_name || 'User',
        lastName: data.lastName || data.last_name || '',
        role: data.role || 'call-center',
        avatar: data.avatar || undefined,
        createdAt: new Date(data.createdAt || Date.now()),
        updatedAt: new Date(data.updatedAt || Date.now()),
      },
      accessToken: data.accessToken || data.access_token || data.token || '',
      refreshToken: data.refreshToken || data.refresh_token || '',
      expiresAt: data.expiresAt || data.expires_at || Date.now() + 3600000,
    };

    return transformedResponse;
  } catch (error: any) {
    console.error('Login failed:', error);
    throw new Error(
      error.response?.data?.message || 'Login failed. Please try again.'
    );
  }
};

/**
 * User logout
 * @param payload - The logout payload
 * @returns The logout response
 */
export const logout = async (
  payload: AuthTypes.LogoutPayload
): Promise<AuthTypes.LogoutResponse> => {
  // TODO: Uncomment when API is working
  // const { data } = await apiClient.post<AuthTypes.LogoutResponse>(
  //   API_ENDPOINTS.AUTH.LOGOUT,
  //   payload
  // );
  // return data;

  // Ignore payload for static response
  void payload;

  // Simulate API delay for testing (1 second)
  await new Promise(resolve => setTimeout(resolve, 1000));

  // Static response for testing
  return {};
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
  payload: AuthTypes.LoginMobilePayload | any
): Promise<AuthTypes.LoginResponse> => {
  try {
    // Extract only the required fields for the API (remove UI-only fields like agree, rememberMe)
    const apiPayload: AuthTypes.LoginMobilePayload = {
      logonId: payload.logonId,
      logonPassword: payload.logonPassword,
    };

    console.log('Sending to API using mob:', apiPayload);

    // Make the API call with LoginID and Password only
    const { data } = await apiClient.post<AuthTypes.ApiLoginResponse>(
      API_ENDPOINTS.AUTH.MOB_LOGIN,
      apiPayload
    );

    console.log('mob Login API Response:', data);

    // Transform the API response to match our internal LoginResponse format
    // TODO: Update this transformation based on your actual API response structure
    const transformedResponse: AuthTypes.LoginResponse = {
      user: {
        id: data.userId || data.id || '1',
        email: data.email || payload.logonId,
        firstName: data.firstName || data.first_name || 'User',
        lastName: data.lastName || data.last_name || '',
        role: data.role || 'call-center',
        avatar: data.avatar || undefined,
        createdAt: new Date(data.createdAt || Date.now()),
        updatedAt: new Date(data.updatedAt || Date.now()),
      },
      accessToken: data.accessToken || data.access_token || data.token || '',
      refreshToken: data.refreshToken || data.refresh_token || '',
      expiresAt: data.expiresAt || data.expires_at || Date.now() + 3600000,
    };

    return transformedResponse;
  } catch (error: any) {
    console.error('Login failed:', error);
    throw new Error(
      error.response?.data?.message || 'Login failed. Please try again.'
    );
  }
};