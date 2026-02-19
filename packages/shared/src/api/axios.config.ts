// API client and services
import axios, { AxiosRequestConfig, AxiosError } from 'axios';
import { API_CONFIG } from '../constants';
import type { ApiResponse } from '../types';
import { useAuthStore } from '../stores/auth.store';

/**
 * Create axios instance with default config
 */
export const apiClient = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  // baseURL: '/api', // Use this for local development with proxy
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000, // 30 seconds
});

// Token endpoint: full URL from env, or /token-dev for web dev proxy
const tokenBaseUrl = process.env.VITE_ENV_TOKEN_URL;

export const apiTokenClient = axios.create({
  baseURL: tokenBaseUrl,
  headers: {
    'Content-Type': 'application/x-www-form-urlencoded',
  },
  timeout: 30000, // 30 seconds
});

export const apiTokenforapplicationClient = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
  timeout: 30000, // 30 seconds
});

/**
 * Request interceptor: add access token for promo banners (and other) requests.
 * Uses same token source as apiClient: env token (client_credentials) or user getAccessToken().
 */
apiTokenforapplicationClient.interceptors.request.use(
  async config => {
    const { envTokenData } = useAuthStore.getState();
    const token = envTokenData?.access_token ?? (await getAccessToken());
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    } else {
      console.warn('[apiTokenforapplicationClient] No access token available');
    }
    return config;
  },
  err => Promise.reject(err)
);

/** Response interceptor: refresh token on 401 / JWT expired and retry */
apiTokenforapplicationClient.interceptors.response.use(
  res => res,
  async (err: AxiosError) => {
    const status = err.response?.status;
    const data = err.response?.data as { error?: string; error_description?: string } | undefined;
    const isTokenExpired =
      status === 401 ||
      (typeof data?.error === 'string' &&
        data.error === 'invalid_token') ||
      (data?.error_description ?? '').toLowerCase().includes('jwt') &&
        (data?.error_description ?? '').toLowerCase().includes('expired');
    const cfg = err.config as typeof err.config & { _retriedTokenRefresh?: boolean };
    if (isTokenExpired && cfg && !cfg._retriedTokenRefresh) {
      cfg._retriedTokenRefresh = true;
      try {
        const { fetchEnvTokens } = await import('./environment');
        await fetchEnvTokens();
        const { envTokenData } = useAuthStore.getState();
        if (cfg.headers && envTokenData?.access_token) {
          cfg.headers.Authorization = `Bearer ${envTokenData.access_token}`;
        }
        return apiTokenforapplicationClient.request(cfg);
      } catch (e) {
        return Promise.reject(e);
      }
    }
    return Promise.reject(err);
  }
);

apiTokenforapplicationClient.interceptors.request.use(
  config => {
    if (config.url?.includes('promobanners')) {
      const requestURL = `${config.baseURL ?? ''}${config.url ?? ''}`;
      console.log('[getPromoBanners] Request URL:', requestURL);
      console.log(
        '[getPromoBanners] Headers:',
        JSON.stringify(config.headers, null, 2)
      );
    }
    return config;
  },
  err => Promise.reject(err)
);

/**
 * Get stored access token
 * Note: Implementation differs between web (localStorage) and mobile (EncryptedSP)
 * This is a placeholder - override in platform-specific code
 */
let getAccessToken: () => Promise<string | null> = async () => null;

export function setTokenGetter(getter: () => Promise<string | null>) {
  getAccessToken = getter;
}

// Environment variables - platform-specific access
declare const process: any;

/**
 * Request interceptor: use token from auth store (set on login via token-dev) for Authorization Bearer.
 * Body payload token (VITE_API_TOKEN) stays separate – used in request body only.
 */
apiClient.interceptors.request.use(
  async config => {
    if (config.headers?.Authorization) {
      return config;
    }
    const { envTokenData } = useAuthStore.getState();
    const token = envTokenData?.access_token ?? (await getAccessToken());
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    } else {
      console.warn('No token available for authorization');
    }
    return config;
  },
  error => Promise.reject(error)
);

/**
 * Response interceptor: on 401 / JWT expired, refresh token and retry the request.
 */
apiClient.interceptors.response.use(
  response => response,
  async (error: AxiosError) => {
    const status = error.response?.status;
    const data = error.response?.data as { error?: string; error_description?: string } | undefined;
    const isTokenExpired =
      status === 401 ||
      (typeof data?.error === 'string' &&
        (data.error === 'invalid_token' ||
          (data.error_description ?? '').toLowerCase().includes('jwt') &&
          (data.error_description ?? '').toLowerCase().includes('expired')));

    const config = error.config as typeof error.config & { _retriedTokenRefresh?: boolean };
    if (isTokenExpired && config && !config._retriedTokenRefresh) {
      config._retriedTokenRefresh = true;
      try {
        const { fetchEnvTokens } = await import('./environment');
        await fetchEnvTokens();
        if (config.headers) {
          const { envTokenData } = useAuthStore.getState();
          if (envTokenData?.access_token) {
            config.headers.Authorization = `Bearer ${envTokenData.access_token}`;
          }
        }
        return apiClient.request(config);
      } catch (refreshError) {
        return Promise.reject(refreshError);
      }
    }

    const message =
      (data as any)?.message ||
      (data as any)?.error_description ||
      error.message ||
      'API request failed';
    return Promise.reject(new Error(message));
  }
);

/**
 * Base API client configuration
 */
interface RequestConfig {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  body?: unknown;
  headers?: Record<string, string>;
}

/**
 * Make API request using axios
 */
export async function apiRequest<T>(
  endpoint: string,
  config: RequestConfig = {}
): Promise<ApiResponse<T>> {
  const { method = 'GET', body, headers = {} } = config;

  const axiosConfig: AxiosRequestConfig = {
    url: endpoint,
    method,
    data: body,
    headers,
  };

  const response = await apiClient.request<ApiResponse<T>>(axiosConfig);
  return response.data;
}
