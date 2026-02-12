import type { EnvTokenResponse } from '../types';
import { apiTokenClient } from './axios.config';
import { useAuthStore } from '../stores/auth.store';

// Environment variables - platform-specific access
// Vite (web) uses import.meta.env, Expo (mobile) uses process.env
declare const process: any;

const ENV_CLIENT_ID = process.env.VITE_ENV_CLIENT_ID || '';
const ENV_CLIENT_SECRET = process.env.VITE_ENV_CLIENT_SECRET || '';

/**
 * Fetches the environment access token(s) and returns the full response.
 * Uses client_credentials grant type.
 * Required for login flows that need the full EnvTokenResponse.
 */
export async function fetchEnvTokens(): Promise<EnvTokenResponse> {
  if (!ENV_CLIENT_ID || !ENV_CLIENT_SECRET) {
    throw new Error(
      'Missing required environment variables (VITE_ENV_CLIENT_ID, VITE_ENV_CLIENT_SECRET). Please check your .env file.'
    );
  }
  try {
    const response = await apiTokenClient.post<EnvTokenResponse>(
      '/',
      new URLSearchParams({
        client_id: ENV_CLIENT_ID,
        client_secret: ENV_CLIENT_SECRET,
        grant_type: 'client_credentials',
      }),
      {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
      }
    );

    const data = response.data;

    // Store the environment token in Zustand
    useAuthStore.getState().setEnvToken(data);

    return data;
  } catch (error) {
    console.error('[EnvAuth] Failed to fetch environment token:', error);
    throw new Error('Failed to authenticate with environment');
  }
}

/**
 * Fetches the environment access token for the application.
 * Uses client_credentials grant type.
 * This token is required for all API calls to the backend.
 * Convenience wrapper that returns only the access_token string.
 */
export async function fetchEnvironmentToken(): Promise<string> {
  const data = await fetchEnvTokens();
  return data.access_token;
}

/**
 * Gets the current environment token.
 * Returns null if no token has been fetched yet.
 */
export function getCurrentToken(): string | null {
  return useAuthStore.getState().envTokenData?.access_token || null;
}

/**
 * Clears the current environment token.
 */
export function clearToken(): void {
  useAuthStore.getState().clearEnvToken();
}
