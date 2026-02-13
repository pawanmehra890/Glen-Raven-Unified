// API client and services
import axios, { AxiosRequestConfig, AxiosError } from 'axios';
import { API_CONFIG } from '../constants';
import type { ApiResponse } from '../types';
import { useAuthStore } from '../stores/auth.store';

declare const process: { env: Record<string, string | undefined> };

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

// Token endpoint: full URL from env (Expo uses EXPO_PUBLIC_*, Vite uses VITE_*)
const tokenBaseUrl =
  process.env.EXPO_PUBLIC_ENV_TOKEN_URL || process.env.VITE_ENV_TOKEN_URL || '';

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
    'Accept': 'application/json',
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

apiTokenforapplicationClient.interceptors.request.use(
  config => {
    if (config.url?.includes('promobanners')) {
      const requestURL = `${config.baseURL ?? ''}${config.url ?? ''}`;
      console.log('[getPromoBanners] Request URL:', requestURL);
      console.log('[getPromoBanners] Headers:', JSON.stringify(config.headers, null, 2));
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

/**
 * Request interceptor to add auth tokens.
 * Skips if Authorization is already set (e.g. PROMO_BANNERS with WCToken).
 * Priority: env token (client_credentials), then user access token from getAccessToken().
 */
apiClient.interceptors.request.use(
  async config => {
    if (config.headers?.Authorization) {
      return config;
    }
    const { envTokenData } = useAuthStore.getState();
    const token = envTokenData?.access_token || (await getAccessToken());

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
 * Response interceptor to handle errors
 */
apiClient.interceptors.response.use(
  response => response,
  (error: AxiosError) => {
    const message =
      (error.response?.data as any)?.message ||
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
