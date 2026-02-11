// Shared constants

/**
 * API Configuration
 * In web (Vite), use import.meta.env.VITE_API_URL
 * In mobile (React Native), use process.env.EXPO_PUBLIC_API_URL
 * For shared code, we provide a default that can be overridden
 */
export const API_CONFIG = {
  BASE_URL: 'https://aekyam-gr-qa-api-gw.acuverinnovation.com/grdev/BFF',
  TIMEOUT: 30000,
  VERSION: '',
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
 * API Endpoints
 */
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    LOGOUT: '/auth/logout',
    REFRESH_TOKEN: '/auth/refresh-token',
    FORGOT_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD: '/auth/reset-password',
  },
  ORDERS: {
    CREATE_DRAFT_ORDER: '/GRBFFCreateDraftOrder/DraftOrder',
    GET_COMPLETE_CUSTOMER_LIST: '/GRBFFGetCompleteCustomerList/ContactScreen',
    MODIFY_FULFILLMENT_OPTIONS: '/orders/modify-fulfillment-options',
    GET_COMPLETE_ITEM_LIST: '/orders/get-complete-item-list',
    GET_FULFILLMENT_OPTIONS_WRAPPER_SERVICE:
      '/orders/get-fulfillment-options-wrapper-service',
    RESERVE_AVAILABLE_INVENTORY_EX: '/orders/reserve-available-inventory-ex',
    GET_ORDER_LINE_DETAILS_FOR_RESERVED_QUANTITY:
      '/orders/get-order-line-details-for-reserved-quantity',
    FIND_INVENTORY_EX: '/orders/find-inventory-ex',
    ADD_RESERVATIONS: '/orders/add-reservations',
    GET_COMMON_CODE_LIST_LINE: '/orders/get-common-code-list',
    GET_COMMON_CODE_LIST_HEADER: '/orders/get-common-code-list-header',
    GET_CHARGE_CATEGORY_LIST_LINE: '/orders/get-charge-category-list',
    GET_CHARGE_CATEGORY_LIST_HEADER: '/orders/get-charge-category-list-header',
    GET_CHARGE_NAME_LIST_LINE: '/orders/get-charge-name-list',
    GET_CHARGE_NAME_LIST_HEADER: '/orders/get-charge-name-list-header',
    CHANGE_ORDER_LINE: '/orders/change-order',
    CHANGE_ORDER_HEADER: '/orders/change-order-header',
    GET_SPECIAL_SERVICES_LIST: '/orders/get-special-services-list',
    GET_CARRIER_SERVICE_LIST: '/orders/get-carrier-service-list',
    GET_FREIGHT_TERMS_LIST: '/orders/get-freight-terms-list',
    GET_ORDER_LIST: '/orders/get-order-list',
  },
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
