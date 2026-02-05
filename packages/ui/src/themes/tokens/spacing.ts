/**
 * Spacing scale
 * Standardized spacing values for margins, paddings, and gaps
 * Values are in pixels
 */

import { ResponsiveSize } from './responsive';

/**
 * Spacing scale - responsive values
 * Base unit: 4px
 */
export const spacing = {
  0: 0,
  1: ResponsiveSize.spacing(4),
  2: ResponsiveSize.spacing(8),
  3: ResponsiveSize.spacing(12),
  4: ResponsiveSize.spacing(16),
  5: ResponsiveSize.spacing(20),
  6: ResponsiveSize.spacing(24),
  7: ResponsiveSize.spacing(28),
  8: ResponsiveSize.spacing(32),
  9: ResponsiveSize.spacing(36),
  10: ResponsiveSize.spacing(40),
  11: ResponsiveSize.spacing(44),
  12: ResponsiveSize.spacing(48),
  14: ResponsiveSize.spacing(56),
  16: ResponsiveSize.spacing(64),
  20: ResponsiveSize.spacing(80),
  24: ResponsiveSize.spacing(96),
  28: ResponsiveSize.spacing(112),
  32: ResponsiveSize.spacing(128),
} as const;

/**
 * Border radius scale
 */
export const borderRadius = {
  none: 0,
  xss: 0.8,
  xs: 2,
  sm: 4,
  DEFAULT: 6,
  md: 8,
  lg: 12,
  xl: 16,
  xxl: 20,
  '2xl': 24,
  '3xl': 32,
  full: 9999,
} as const;

export const padding = {
  none: 0,
  xs: spacing[1],
  sm: spacing[2],
  md: spacing[3],
  lg: spacing[4],
  xl: spacing[5],
  '2xl': spacing[6],
  '3xl': spacing[7],
  full: spacing[8],
};

export const margin = {
  none: 0,
  xs: spacing[1],
  sm: spacing[2],
  md: spacing[3],
  lg: spacing[4],
  xl: spacing[5],
  '2xl': spacing[6],
  '3xl': spacing[7],
  full: spacing[8],
};

export type Spacing = typeof spacing;
export type BorderRadius = typeof borderRadius;
export type Padding = typeof padding;
export type Margin = typeof margin;
