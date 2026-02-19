import { API_ENDPOINTS } from '../constants';
import * as AuthTypes from '../types/auth';
import type { User, UserRole } from '../types';
import { useAuthStore } from '../stores/auth.store';
import { apiClient } from './index';

/**
 * Web login – BFF/LoginPage.
 * Sends flat payload { LoginID, Password, Timeout }; response is flat { UserToken, LoginID, UserName, User_key, ... }.
 */
export const web_login = async (
  payload: AuthTypes.WebLoginPayload
): Promise<AuthTypes.ProcessedLoginResponse> => {
  try {
    const { data } = await apiClient.post<AuthTypes.WebLoginResponse>(
      API_ENDPOINTS.AUTH.LOGIN,
      payload,
      { headers: { Accept: 'application/json' } }
    );

    const loginOutput = data as AuthTypes.WebLoginResponse;
    if (!loginOutput?.UserToken || !loginOutput?.LoginID) {
      throw new Error('Invalid login response: missing UserToken or LoginID');
    }

    const displayName = loginOutput.UserName ?? loginOutput.LoginID ?? '';

    const user: User = {
      id: loginOutput.User_key ?? loginOutput.LoginID,
      email: loginOutput.LoginID,
      firstName: displayName,
      lastName: '',
      role: 'call-center' as UserRole,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const envToken = useAuthStore.getState().envTokenData?.access_token ?? '';

    return {
      user,
      accessToken: envToken,
      refreshToken: '',
      expiresAt: Date.now() + 30 * 60 * 1000,
      userToken: loginOutput.UserToken,
      loginId: loginOutput.LoginID,
    };
  } catch (error: any) {
    console.error('Login failed:', error);
    const message =
      error.response?.data?.message ??
      (typeof error.response?.data === 'string' ? error.response.data : null) ??
      error.message ??
      'Login failed. Please try again.';
    throw new Error(message);
  }
};

/**
 * Web logout – BFF/Logout (GRBFFRegisterLogout).
 * Sends WebLogoutPayload with env token in Authorization.
 */
export const web_logout = async (
  payload: AuthTypes.WebLogoutPayload
): Promise<AuthTypes.WebLogoutResponse> => {
  try {
    const { data } = await apiClient.post<AuthTypes.WebLogoutResponse>(
      API_ENDPOINTS.AUTH.LOGOUT,
      payload,
      { headers: { Accept: 'application/json' } }
    );
    return data ?? { API: { Output: {}, Name: '' } };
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

export const mob_login_with_guest_user =
  async (): Promise<AuthTypes.MobileLoginResponse> => {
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
          ? (responseData?.message ??
            responseData?.error ??
            JSON.stringify(responseData))
          : String(responseData ?? '');
      console.error(
        'Mobile login with guest failed:',
        error.response?.status,
        serverMessage
      );
      throw new Error(
        serverMessage ||
          error.message ||
          'Guest login failed. Please try again.'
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
        ? (responseData?.message ??
          responseData?.error ??
          JSON.stringify(responseData))
        : String(responseData ?? '');
    console.error(
      'ForgotPasswordMobile failed:',
      error.response?.status,
      serverMessage
    );
    throw new Error(
      serverMessage ||
        error.message ||
        'Forgot password failed. Please try again.'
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
        ? (responseData?.message ??
          responseData?.error ??
          JSON.stringify(responseData))
        : String(responseData ?? '');
    console.error(
      'Mobile logout failed:',
      error.response?.status,
      serverMessage
    );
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
        ? (responseData?.message ??
          responseData?.error ??
          JSON.stringify(responseData))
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
    const { data } =
      await apiClient.post<AuthTypes.ResetPasswordMobileResponse>(
        API_ENDPOINTS.MOBILE_AUTH.RESET_PASSWORD,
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
      'ResetPasswordMobile failed:',
      error.response?.status,
      serverMessage
    );
    throw new Error(
      serverMessage ||
        error.message ||
        'Reset password failed. Please try again.'
    );
  }
};
