/**
 * Typography tokens
 * Font families, sizes, weights, and line heights
 * Font sizes are responsive and scale based on device width
 */

import { ResponsiveSize } from './responsive';

/**
 * Typography scale with responsive font sizes
 */
export const typography = {
  fontFamily: {
    sans: ['Inter', 'system-ui', 'sans-serif'],
  },
  fontSize: {
    xxs: ResponsiveSize.fontSize(11),
    xs: ResponsiveSize.fontSize(12),
    sm: ResponsiveSize.fontSize(14),
    base: ResponsiveSize.fontSize(16),
    lg: ResponsiveSize.fontSize(18),
    xl: ResponsiveSize.fontSize(20),
    '2xl': ResponsiveSize.fontSize(24),
    '3xl': ResponsiveSize.fontSize(30),
    '4xl': ResponsiveSize.fontSize(36),
    '5xl': ResponsiveSize.fontSize(48),
  },
  fontWeight: {
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  },
  lineHeight: {
    none: 1,
    tight: 1.25,
    snug: 1.375,
    normal: 1.5,
    relaxed: 1.625,
    loose: 2,
    extraLoose: 2.5,
  },
} as const;

export type Typography = typeof typography;
