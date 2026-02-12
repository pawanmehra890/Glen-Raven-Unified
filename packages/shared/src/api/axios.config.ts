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
    'Content-Type': 'application/json',
  },
  timeout: 30000, // 30 seconds
});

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
 * Request interceptor to add auth tokens
 * Priority: Static Env Token > User access token > Internal Environment token
 */
apiClient.interceptors.request.use(
  async config => {
    // Get tokens from Zustand store
    const { envTokenData } = useAuthStore.getState();

    // Priority order for tokens:
    // 1. Static environment token (from .env)
    // 2. Internal environment token (fetched dynamically)
    // 3. User access token (from storage)
    const token =
      process.env.VITE_ENV_STATIC_TOKEN ||
      envTokenData?.access_token ||
      (await getAccessToken());

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
      console.log('Authorization header set with token');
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
