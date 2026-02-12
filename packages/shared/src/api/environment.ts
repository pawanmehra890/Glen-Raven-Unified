import * as EnvironmentTypes from '../types/environment';
import { apiTokenClient } from './axios.config';

// Environment variables - platform-specific access
// Vite (web) uses import.meta.env, Expo (mobile) uses process.env
interface ProcessEnv {
  VITE_ENV_CLIENT_ID?: string;
  VITE_ENV_CLIENT_SECRET?: string;
  VITE_ENV_GRANT_TYPE?: string;
}

declare const process: {
  env: ProcessEnv;
};

const ENV_CLIENT_ID = process.env.VITE_ENV_CLIENT_ID || '';
const ENV_CLIENT_SECRET = process.env.VITE_ENV_CLIENT_SECRET || '';
const ENV_GRANT_TYPE = process.env.VITE_ENV_GRANT_TYPE || '';

/**
 * Fetches the environment tokens for the application.
 * This token is required for all API calls to the backend.
 * @returns The response from the API call.
 */
export const fetchEnvTokens =
  async (): Promise<EnvironmentTypes.EnvTokenResponse> => {
    // console.log('ENV_CLIENT_ID', ENV_CLIENT_ID);
    // console.log('ENV_CLIENT_SECRET', ENV_CLIENT_SECRET);
    // console.log('ENV_GRANT_TYPE', ENV_GRANT_TYPE);

    // if (!ENV_CLIENT_ID || !ENV_CLIENT_SECRET || !ENV_GRANT_TYPE) {
    //   throw new Error(
    //     'Missing required environment variables. Please check your .env file.'
    //   );
    // }

    const { data } =
      await apiTokenClient.post<EnvironmentTypes.EnvTokenResponse>(
        '/',
        new URLSearchParams({
          client_id: 'WCS-USER',
          client_secret: 'ZivDrVoUeJy85kJfkX25vwSoBnkTZft2',
          grant_type: 'client_credentials',
        })
      );

    return data;
  };
