import { API_ENDPOINTS } from '../constants';
import * as AuthTypes from '../types/auth';
import type { User, UserRole } from '../types';
import { useAuthStore } from '../stores/auth.store';
import { apiClient } from './axios.config';
import { ApiError, getBackendErrorMessage } from './errors';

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
  } catch (error: unknown) {
    console.error('Login failed:', error);
    if (error instanceof ApiError) throw error;
    const e = error as { response?: { data?: unknown }; message?: string };
    const message =
      getBackendErrorMessage(e.response?.data) ??
      (typeof e.response?.data === 'string' ? e.response.data : null) ??
      e.message ??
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
  } catch (error: unknown) {
    console.error('Logout failed:', error);
    if (error instanceof ApiError) throw error;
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
  } catch (error: unknown) {
    if (error instanceof ApiError) throw error;
    const e = error as {
      response?: { data?: unknown; status?: number };
      message?: string;
    };
    const message =
      getBackendErrorMessage(e.response?.data) ??
      e.message ??
      'Login failed. Please try again.';
    console.error('Mobile login failed:', e.response?.status, message);
    throw new Error(message);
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
    } catch (error: unknown) {
      if (error instanceof ApiError) throw error;
      const e = error as {
        response?: { data?: unknown; status?: number };
        message?: string;
      };
      const message =
        getBackendErrorMessage(e.response?.data) ??
        e.message ??
        'Guest login failed. Please try again.';
      console.error(
        'Mobile login with guest failed:',
        e.response?.status,
        message
      );
      throw new Error(message);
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
  } catch (error: unknown) {
    if (error instanceof ApiError) throw error;
    const e = error as {
      response?: { data?: unknown; status?: number };
      message?: string;
    };
    const message =
      getBackendErrorMessage(e.response?.data) ??
      e.message ??
      'Forgot password failed. Please try again.';
    console.error('ForgotPasswordMobile failed:', e.response?.status, message);
    throw new Error(message);
  }
    catch (error: any) {
  const responseData = error.response?.data;
  const serverMessage =
    typeof responseData === 'object'
      ? responseData?.message ?? responseData?.error ?? JSON.stringify(responseData)
      : String(responseData ?? '');
  console.error('Mobile login with guest user failed:', error.response?.status, serverMessage);
  throw new Error(serverMessage || error.message || 'Guest login failed. Please try again.');
} } 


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
  } catch (error: unknown) {
    if (error instanceof ApiError) throw error;
    const e = error as {
      response?: { data?: unknown; status?: number };
      message?: string;
    };
    const message =
      getBackendErrorMessage(e.response?.data) ??
      e.message ??
      'Logout failed. Please try again.';
    console.error('Mobile logout failed:', e.response?.status, message);
    throw new Error(message);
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
    return data ?? {};
  } catch (error: unknown) {
    if (error instanceof ApiError) throw error;
    const e = error as {
      response?: { data?: unknown; status?: number };
      message?: string;
    };
    const message =
      getBackendErrorMessage(e.response?.data) ??
      e.message ??
      'Guest logout failed. Please try again.';
    console.error('Mobile logout guest failed:', e.response?.status, message);
    throw new Error(message);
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
  } catch (error: unknown) {
    if (error instanceof ApiError) throw error;
    const e = error as {
      response?: { data?: unknown; status?: number };
      message?: string;
    };
    const message =
      getBackendErrorMessage(e.response?.data) ??
      e.message ??
      'Reset password failed. Please try again.';
    console.error('ResetPasswordMobile failed:', e.response?.status, message);
    throw new Error(message);
  }
};
