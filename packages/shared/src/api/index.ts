// API client and services
import { API_CONFIG, STORAGE_KEYS } from '../constants';
import type { ApiResponse, AuthCredentials, AuthResponse } from '../types';

/**
 * Base API client configuration
 */
interface RequestConfig {
    method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
    body?: unknown;
    headers?: Record<string, string>;
}

/**
 * Get stored access token
 * Note: Implementation differs between web (localStorage) and mobile (AsyncStorage)
 * This is a placeholder - override in platform-specific code
 */
let getAccessToken: () => Promise<string | null> = async () => null;

export function setTokenGetter(getter: () => Promise<string | null>) {
    getAccessToken = getter;
}

/**
 * Make API request
 */
export async function apiRequest<T>(
    endpoint: string,
    config: RequestConfig = {}
): Promise<ApiResponse<T>> {
    const { method = 'GET', body, headers = {} } = config;
    
    const token = await getAccessToken();
    
    const url = `${API_CONFIG.BASE_URL}/${API_CONFIG.VERSION}${endpoint}`;
    
    const response = await fetch(url, {
        method,
        headers: {
            'Content-Type': 'application/json',
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
            ...headers,
        },
        body: body ? JSON.stringify(body) : undefined,
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || 'API request failed');
    }

    return data;
}

/**
 * Auth API endpoints
 */
export const authApi = {
    login: (credentials: AuthCredentials) =>
        apiRequest<AuthResponse>('/auth/login', {
            method: 'POST',
            body: credentials,
        }),

    logout: () =>
        apiRequest<void>('/auth/logout', {
            method: 'POST',
        }),

    refreshToken: (refreshToken: string) =>
        apiRequest<AuthResponse>('/auth/refresh', {
            method: 'POST',
            body: { refreshToken },
        }),

    forgotPassword: (email: string) =>
        apiRequest<void>('/auth/forgot-password', {
            method: 'POST',
            body: { email },
        }),
};

/**
 * User API endpoints
 */
export const userApi = {
    getMe: () => apiRequest<AuthResponse['user']>('/users/me'),
    
    updateProfile: (data: Partial<AuthResponse['user']>) =>
        apiRequest<AuthResponse['user']>('/users/me', {
            method: 'PATCH',
            body: data,
        }),
};
