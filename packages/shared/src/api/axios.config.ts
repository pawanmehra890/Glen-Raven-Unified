// API client and services
import axios, { AxiosRequestConfig, AxiosError } from 'axios';
import { API_CONFIG } from '../constants';
import type { ApiResponse } from '../types';

/**
 * Create axios instance with default config
 */
export const apiClient = axios.create({
  // baseURL: `${API_CONFIG.BASE_URL}`,
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000, // 30 seconds
});

export const apiTokenClient = axios.create({
  baseURL: '/token',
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

/**
 * Request interceptor to add auth token
 */
apiClient.interceptors.request.use(
  async config => {
    const token = await getAccessToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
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
