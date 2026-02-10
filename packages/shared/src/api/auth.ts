import { API_ENDPOINTS } from '../constants';
import * as AuthTypes from '../types/auth';
import { apiClient } from './index';

/**
 * User login
 * @param payload - The login credentials
 * @returns The login response with user details and token
 */
export const login = async (
  payload: AuthTypes.LoginPayload
): Promise<AuthTypes.LoginResponse> => {
  const { data } = await apiClient.post<AuthTypes.LoginResponse>(
    API_ENDPOINTS.AUTH.LOGIN,
    payload
  );
  return data;
};

/**
 * User logout
 * @param payload - The logout payload
 * @returns The logout response
 */
export const logout = async (
  payload: AuthTypes.LogoutPayload
): Promise<AuthTypes.LogoutResponse> => {
  const { data } = await apiClient.post<AuthTypes.LogoutResponse>(
    API_ENDPOINTS.AUTH.LOGOUT,
    payload
  );
  return data;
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
