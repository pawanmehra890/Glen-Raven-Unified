/**
 * Responsive sizing utilities for mobile and tablet.
 *
 * - Reference width: 393px (mobile). Scaling is capped at MAX_SCALE_WIDTH (600px)
 *   so tablet UIs scale proportionally without becoming oversized.
 * - Use useTheme().responsive in components for reactive spacing, typography, padding, margin.
 * - Use useResponsive() for breakpoint checks (isTablet, isMobile) and suggestedColumns for grids.
 * - Responsive tokens update on window resize/rotation via useWindowDimensions in ThemeProvider.
 */

import { Dimensions, PixelRatio, Platform } from 'react-native';

/** Reference width used for 1:1 scaling on typical mobile */
export const REFERENCE_WIDTH = 393;
/** Max width used in scale denominator so tablet doesn't over-scale */
export const MAX_SCALE_WIDTH = 600;

/** Extra scale multiplier for icon sizes on tablet (≥600px) - makes icons larger on tablets */
export const TABLET_ICON_SCALE = 1.2;

/** Breakpoints (px) for device-based styling */
export const BREAKPOINTS = {
  /** Mobile portrait/compact */
  sm: 600,
  /** Tablet */
  md: 768,
  /** Large tablet / small desktop */
  lg: 1024,
} as const;

export type Breakpoint = keyof typeof BREAKPOINTS;

/** Get scale factor for a given width (capped for tablet) */
export function getScaleFactor(width: number): number {
  const effectiveWidth = Math.min(width, MAX_SCALE_WIDTH);
  return effectiveWidth / REFERENCE_WIDTH;
}

/** Device type from width */
export function getDeviceType(width: number): 'mobile' | 'tablet' | 'large' {
  if (width >= BREAKPOINTS.lg) return 'large';
  if (width >= BREAKPOINTS.sm) return 'tablet';
  return 'mobile';
}

/** Current window width (for static use; use useWindowDimensions for reactive) */
function getScreenWidth(): number {
  return Dimensions.get('window').width;
}

/**
 * Scale a value by current (or given) screen width.
 * On web, returns the value unchanged unless width is passed.
 */
function scale(value: number, width: number | undefined): number {
  if (Platform.OS === 'web' && width === undefined) return value;
  const w = width ?? getScreenWidth();
  const factor = getScaleFactor(w);
  const scaled = value * factor;
  return PixelRatio.roundToNearestPixel(scaled);
}

/**
 * ResponsiveSize utility object.
 * When used without width (static), uses current Dimensions.get('window').
 * For reactive updates on resize/rotation, use useResponsiveTokens() from theme or useResponsive().
 */
export const ResponsiveSize = {
  width: (width: number, screenWidth?: number): number =>
    scale(width, screenWidth),
  fontSize: (size: number, screenWidth?: number): number =>
    scale(size, screenWidth),
  height: (height: number, screenWidth?: number): number =>
    scale(height, screenWidth),
  spacing: (space: number, screenWidth?: number): number =>
    scale(space, screenWidth),
  getReferenceWidth: (): number => REFERENCE_WIDTH,
  getScreenWidth: (): number => getScreenWidth(),
  getScaleFactor: (w?: number): number => getScaleFactor(w ?? getScreenWidth()),
} as const;

/** Spacing scale keys and base values (base unit 4px) */
const SPACING_BASE: Record<number, number> = {
  0: 0,
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  7: 28,
  8: 32,
  9: 36,
  10: 40,
  11: 44,
  12: 48,
  14: 56,
  16: 64,
  20: 80,
  24: 96,
  28: 112,
  32: 128,
};

/** Icon size base values (for responsive scaling) */
const ICON_SIZE_BASE: Record<string, number> = {
  xs: 12,
  sm: 16,
  md: 20,
  lg: 24,
  xl: 28,
  '2xl': 32,
};

/** Font size base values */
const FONT_SIZE_BASE: Record<string, number> = {
  xxs: 11,
  xs: 12,
  sm: 14,
  base: 16,
  lg: 18,
  xl: 20,
  '2xl': 24,
  '3xl': 30,
  '4xl': 36,
  '5xl': 48,
};

/**
 * Create responsive spacing object for a given screen width.
 * Use in ThemeProvider with useWindowDimensions for reactive tokens.
 */
export function createResponsiveSpacing(screenWidth: number) {
  const sp: Record<number, number> = { 0: 0 };
  (Object.keys(SPACING_BASE) as unknown as number[]).forEach((key) => {
    if (key === 0) return;
    sp[key] = ResponsiveSize.spacing(SPACING_BASE[key], screenWidth);
  });
  return sp as Record<keyof typeof SPACING_BASE, number>;
}

/**
 * Create responsive icon sizes for a given screen width.
 * Mobile: uses base sizes. Tablet: scales proportionally + TABLET_ICON_SCALE for larger touch targets.
 */
export function createResponsiveIconSizes(screenWidth: number) {
  const deviceType = getDeviceType(screenWidth);
  const tabletMultiplier = deviceType !== 'mobile' ? TABLET_ICON_SCALE : 1;
  const iconSizes: Record<string, number> = {};
  (Object.entries(ICON_SIZE_BASE) as [keyof typeof ICON_SIZE_BASE, number][]).forEach(
    ([key, value]) => {
      const scaled = scale(value, screenWidth) * tabletMultiplier;
      iconSizes[key] = PixelRatio.roundToNearestPixel(scaled);
    }
  );
  return iconSizes as Record<keyof typeof ICON_SIZE_BASE, number>;
}

/**
 * Create responsive typography.fontSize for a given screen width.
 */
export function createResponsiveFontSizes(screenWidth: number) {
  const fs: Record<string, number> = {};
  (Object.entries(FONT_SIZE_BASE) as [keyof typeof FONT_SIZE_BASE, number][]).forEach(
    ([key, value]) => {
      fs[key] = ResponsiveSize.fontSize(value, screenWidth);
    }
  );
  return fs as Record<keyof typeof FONT_SIZE_BASE, number>;
}

/**
 * Create full responsive tokens (spacing, typography, padding, margin) for a given width.
 * Used by ThemeProvider to supply reactive tokens.
 */
export function createResponsiveTokens(screenWidth: number) {
  const spacing = createResponsiveSpacing(screenWidth);
  const iconSize = createResponsiveIconSizes(screenWidth);
  const fontSize = createResponsiveFontSizes(screenWidth);
  const typography = {
    fontFamily: { sans: ['Inter', 'system-ui', 'sans-serif'] as const },
    fontSize,
    fontWeight: {
      normal: '400',
      medium: '500',
      semibold: '600',
      bold: '700',
    } as const,
    lineHeight: {
      none: 1,
      tight: 1.25,
      snug: 1.375,
      normal: 1.5,
      relaxed: 1.625,
      loose: 2,
      extraLoose: 2.5,
    } as const,
  } as const;
  const padding = {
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
  const margin = {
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
  return {
    spacing,
    iconSize,
    typography,
    padding,
    margin,
    scaleFactor: getScaleFactor(screenWidth),
    deviceType: getDeviceType(screenWidth),
    isTablet: getDeviceType(screenWidth) !== 'mobile',
    isMobile: getDeviceType(screenWidth) === 'mobile',
  };
}

export type ResponsiveTokens = ReturnType<typeof createResponsiveTokens>;
