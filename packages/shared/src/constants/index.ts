// Shared constants

declare const process: { env: Record<string, string | undefined> } | undefined;

/**
 * API base URL - override via EXPO_PUBLIC_API_URL (mobile/tablet) or VITE_API_URL (web)
 * so different builds can point to the correct API.
 */
const _baseUrl =
  (typeof process !== 'undefined' && process?.env?.EXPO_PUBLIC_API_URL) ||
  (typeof process !== 'undefined' && process?.env?.VITE_API_URL) ||
  'https://aekyam-gr-qa-api-gw.acuverinnovation.com/grdev';

/**
 * API Configuration
 * In web (Vite), use import.meta.env.VITE_API_URL
 * In mobile (React Native), use process.env.EXPO_PUBLIC_API_URL
 * For shared code, we provide a default that can be overridden
 */
export const API_CONFIG = {
  BASE_URL: 'https://aekyam-gr-qa-api-gw.acuverinnovation.com/grdev',
  // BASE_URL: _baseUrl,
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
  MOBILE_AUTH_RESPONSE: 'MOBILE_AUTH_RESPONSE',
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
    LOGIN: '/BFF/LoginPage',

    LOGOUT: '/BFF/Logout',
    MOB_LOGOUT: '/mobile/Logout',
    REFRESH_TOKEN: '/BFF/auth/refresh-token',
    FORGOT_PASSWORD: '/BFF/auth/forgot-password',
    RESET_PASSWORD: '/BFF/auth/reset-password',
  },
  
  PROFILE: {
    TERMS_AND_CONDITIONS: '/mobile/homescreen/termsconditions',
    CUSTOMER_CARE_DETAILS: '/mobile/homescreen/customercaredetails',
    PRIVACY_POLICIES: '/mobile/homescreen/privacypolicies',
  },

  ORDERS: {
    CREATE_DRAFT_ORDER: '/BFF/GRBFFCreateDraftOrder/DraftOrder',
    GET_COMPLETE_CUSTOMER_LIST:
      '/BFF/GRBFFGetCompleteCustomerList/ContactScreen',
    MODIFY_FULFILLMENT_OPTIONS: '/BFF/GRBFFModifyFulfillmentOptions',
    GET_COMPLETE_ITEM_LIST: '/BFF/GRBFFGetCompleteItemList',
    GET_FULFILLMENT_OPTIONS_WRAPPER_SERVICE:
      '/BFF/GetFulfillmentOptionsWrapperService',
    RESERVE_AVAILABLE_INVENTORY_EX: '/BFF/ReserveAvailableInventoryEx',
    GET_ORDER_LINE_DETAILS_FOR_RESERVED_QUANTITY:
      '/BFF/GetOrderLineDetailsforReservedQuantity',
    FIND_INVENTORY_EX: '/BFF/FindInventoryEx',
    ADD_RESERVATIONS: '/BFF/ReserveAvailableInventoryEx',
    GET_COMMON_CODE_LIST_LINE: '/BFF/orders/get-common-code-list',
    GET_COMMON_CODE_LIST_HEADER: '/BFF/orders/get-common-code-list-header',
    GET_CHARGE_CATEGORY_LIST_LINE: '/BFF/orders/get-charge-category-list',
    GET_CHARGE_CATEGORY_LIST_HEADER:
      '/BFF/orders/get-charge-category-list-header',
    GET_CHARGE_NAME_LIST_LINE: '/BFF/orders/get-charge-name-list',
    GET_CHARGE_NAME_LIST_HEADER: '/BFF/orders/get-charge-name-list-header',
    CHANGE_ORDER_LINE: '/BFF/orders/change-order',
    CHANGE_ORDER_HEADER: '/BFF/orders/change-order-header',
    GET_SPECIAL_SERVICES_LIST: '/BFF/orders/get-special-services-list',
    GET_CARRIER_SERVICE_LIST: '/BFF/GRBFFGetCarrierServiceList',
    GET_FREIGHT_TERMS_LIST: '/BFF/orders/get-freight-terms-list',
    GET_ORDER_LIST: '/BFF/orders/get-order-list',
    ADD_LINE_ITEM: '/BFF/orders/add-line-item',
  },

  // MOBILE AUTH END POINTS

// MOBILE AUTH END POINTS
  MOBILE_AUTH: {
    MOB_LOGIN: '/mobile/LoginPage',
    MOB_LOGIN_WITH_GUEST_USER: '/mobile/LoginPage/guest',
    MOB_LOGOUT: '/mobile/LogoutPage',
    MOB_LOGOUT_WITH_GUEST_USER: '/mobile/LogoutPage/guest',
    FORGOT_PASSWORD_MOBILE: '/mobile/ForgetPassword',
    RESET_PASSWORD: '/mobile/ResetPassword'
  },

  DASHBOARD: {
    GET_PROMO_BANNERS: '/mobile/homescreen/promobanners',
  },

  SAVED_SEARCHES: {
    CREATE: '/BFF/landingpage/savedsearches/create',
    GET_LIST: '/BFF/landingpage/savedsearches/getlist',
    MODIFY: '/BFF/landingpage/savedsearches/modify',
  },
  LANDING_PAGE: {
    ALERTS_AND_EXCEPTION: '/BFF/landingpage/alertsandexception',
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
  PROMO_BANNERS: 'promo-banners',
  ALERTS_AND_EXCEPTIONS: 'alerts-and-exceptions',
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
