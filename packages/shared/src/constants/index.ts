// Shared constants

/**
 * API Configuration
 * In web (Vite), use import.meta.env.VITE_API_URL
 * In mobile (React Native), use process.env.EXPO_PUBLIC_API_URL
 * For shared code, we provide a default that can be overridden
 */
export const API_CONFIG = {
  BASE_URL: 'https://api.glenraven.com',
  TIMEOUT: 30000,
  VERSION: 'v1',
} as const;

/**
 * App Configuration
 */
export const APP_CONFIG = {
  APP_NAME: 'Glen Raven',
  VERSION: '1.0.0',
  SUPPORT_EMAIL: 'support@glenraven.com',
} as const;

/**
 * Storage Keys
 */
export const STORAGE_KEYS = {
  ACCESS_TOKEN: 'glen_raven_access_token',
  REFRESH_TOKEN: 'glen_raven_refresh_token',
  USER: 'glen_raven_user',
  THEME: 'glen_raven_theme',
} as const;

/**
 * Route paths
 */
export const ROUTES = {
  HOME: '/',
  LOGIN: '/auth/login',
  REGISTER: '/auth/register',
  FORGOT_PASSWORD: '/auth/forgot-password',
  DASHBOARD: '/dashboard',
  PROFILE: '/profile',
  SETTINGS: '/settings',
} as const;

/**
 * Query Keys for data fetching
 */
export const QUERY_KEYS = {
  USER: 'user',
  USERS: 'users',
  PRODUCTS: 'products',
  ORDERS: 'orders',
  SAVED_SEARCHES: 'saved-searches',
  SAVED_SEARCH: 'saved-search',
  TABLES: 'tables',
  FILTER_FIELDS: 'filter-fields',
  FILTER_OPTIONS: 'filter-options',
} as const;

/**
 * Validation rules
 */
export const VALIDATION = {
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PASSWORD_MIN_LENGTH: 8,
  NAME_MIN_LENGTH: 2,
  NAME_MAX_LENGTH: 50,
} as const;
