// Shared package - main entry point

// ============================================
// Barrel Exports (all exports from modules)
// ============================================
export * from './types';
export * from './constants';
export * from './utils';
export * from './hooks';
export * from './api';
export * from './schemas';
export * from './logger';
export * from './formatters';
export * from './stores';
export * from './config';

// ============================================
// Type-Only Exports
// ============================================
export type { SvgIconProps } from './types/ui';

// ============================================
// Named Exports
// ============================================
export {
  useWebLogin,
  useMobileLogin,
  useWebLogout,
  useMobileLogout,
} from './hooks/auth';
export { Logger } from './logger';
export {
  formatQuantityUS,
  validateQuantity,
  MIN_VALID_QUANTITY,
} from './utils/format';
export type { ValidateQuantityResult } from './utils/format';
