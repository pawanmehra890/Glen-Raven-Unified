// API client and services
import axios, { AxiosRequestConfig, AxiosError } from 'axios';
import { API_CONFIG } from '../constants';
import type { ApiResponse } from '../types';
import { useAuthStore } from '../stores/auth.store';
import { useTabsStore } from '../stores/tabs.store';
import { useBreadcrumbStore } from '../stores/breadcrumb.store';
import { fetchEnvTokens } from './environment';
import { parseApiError, isUnauthenticatedBackendResponse } from './errors';

/** Called when 401 persists after refetching env token (user/session expired). App should clear auth and redirect to login. */
let onUnauthorized: (() => void) | null = null;

export function setUnauthorizedHandler(handler: () => void) {
  onUnauthorized = handler;
}

/**
 * Base URL for API: use VITE_API_BASE_URL in web dev to hit the Vite proxy (avoids CORS).
 * e.g. VITE_API_BASE_URL=/api in .env so requests go to same origin and proxy forwards to real API.
 */
const apiBaseUrl =
  (typeof process !== 'undefined' && process.env?.VITE_API_BASE_URL) ||
  API_CONFIG.BASE_URL;

/**
 * Create axios instance with default config
 */
export const apiClient = axios.create({
  baseURL: apiBaseUrl,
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

/** Response interceptor: refresh token on 401 / 400+YCP0427 / JWT expired and retry */
apiTokenforapplicationClient.interceptors.response.use(
  res => res,
  async (err: AxiosError) => {
    const status = err.response?.status;
    const data = err.response?.data as
      | { error?: string; error_description?: string }
      | undefined;
    const isTokenExpired =
      status === 401 ||
      (status === 400 && isUnauthenticatedBackendResponse(data)) ||
      (typeof data?.error === 'string' && data.error === 'invalid_token') ||
      ((data?.error_description ?? '').toLowerCase().includes('jwt') &&
        (data?.error_description ?? '').toLowerCase().includes('expired'));
    const cfg = err.config as typeof err.config & {
      _retriedTokenRefresh?: boolean;
    };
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
        return Promise.reject(e instanceof AxiosError ? parseApiError(e) : e);
      }
    }
    return Promise.reject(parseApiError(err));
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
 * Response interceptor for app token client: on 401/403, clear auth and set sessionInvalid.
 */
apiTokenforapplicationClient.interceptors.response.use(
  response => response,
  (error: AxiosError) => {
    const status = error.response?.status;
    if (status === 401 || status === 403) {
      const state = useAuthStore.getState();
      const hadSession =
        !!state.mobileAuthResponse ||
        !!state.isAuthenticated ||
        !!state.user;
      // Only clear auth and redirect when we had a session; otherwise leave
      // store untouched (e.g. keep env token for login) and avoid redirect loop
      if (hadSession) {
        state.clearMobileAuth();
        state.clearAuth();
        state.setGuest(false);
        state.setSessionInvalid(true);
      }
    }
    return Promise.reject(error);
  }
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
 * Response interceptor: on 401 or 400+YCP0427 (not authenticated), refetch env token and retry once.
 * If still 401 or 400+YCP0427 after retry, clear auth and call onUnauthorized (e.g. redirect to login).
 */
apiClient.interceptors.response.use(
  response => response,
  async (error: AxiosError) => {
    const config = error.config as AxiosRequestConfig & {
      __retriedDueTo401?: boolean;
    };
    const status = error.response?.status;
    const isLoginRequest = config?.url?.includes('LoginPage') ?? false;
    const needsTokenRetry =
      (status === 401 ||
        (status === 400 &&
          isUnauthenticatedBackendResponse(error.response?.data))) &&
      config &&
      !isLoginRequest;

    if (needsTokenRetry) {
      const alreadyRetried = config.__retriedDueTo401 === true;

      if (!alreadyRetried) {
        try {
          await fetchEnvTokens();
          config.__retriedDueTo401 = true;
          // Remove old Authorization so request interceptor sets the new token from store
          if (config.headers) {
            delete config.headers.Authorization;
          }
          return apiClient.request(config);
        } catch {
          // Env token refetch failed – do not redirect to login; clear env token and reject
          useAuthStore.getState().clearEnvToken();
          return Promise.reject(parseApiError(error));
        }
      }

      // Second 401/400+YCP0427 after retry: user/session expired – clear and redirect to login
      useAuthStore.getState().clearAuth();
      useAuthStore.getState().clearEnvToken();
      useTabsStore.getState().clearTabs();
      useBreadcrumbStore
        .getState()
        .setBreadcrumb([{ label: 'Home', tabId: null }]);
      onUnauthorized?.();
    }

    return Promise.reject(parseApiError(error));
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
