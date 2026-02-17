/**
 * useIconSize - Responsive icon/SVG dimensions for mobile and tablet.
 *
 * Scales icon width/height based on screen width:
 * - Mobile: base sizes with slight scaling
 * - Tablet: proportionally larger for better touch targets and visibility
 *
 * Usage:
 *   const iconSize = useIconSize(20);
 *   <Icon width={iconSize} height={iconSize} />
 *
 *   const { md, size } = useIconSize();
 *   <Icon width={md} height={md} />
 *   <Icon width={size(24)} height={size(24)} />
 */

import { PixelRatio } from 'react-native';
import { useTheme } from './useTheme.native';
import {
  ResponsiveSize,
  getDeviceType,
  TABLET_ICON_SCALE,
} from '../tokens/responsive';
import { useWindowDimensions } from 'react-native';

export type IconSizeKey = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';

export interface UseIconSizeReturn {
  /** Predefined responsive sizes: xs(12), sm(16), md(20), lg(24), xl(28), 2xl(32) */
  xs: number;
  sm: number;
  md: number;
  lg: number;
  xl: number;
  '2xl': number;
  /** Scale any base size (e.g. size(18) for 18px base) */
  size: (baseSize: number) => number;
}

/**
 * Returns responsive icon dimensions. Use for SVG/icon width and height props
 * to maintain pixel-perfect alignment and consistent aspect ratio across devices.
 */
export function useIconSize(): UseIconSizeReturn;

/**
 * Returns a single scaled size for the given base value.
 * Use when you need a custom size: useIconSize(18) → scaled 18px
 */
export function useIconSize(baseSize: number): number;

/**
 * Returns a predefined token size: useIconSize('md') → responsive md size
 */
export function useIconSize(sizeKey: IconSizeKey): number;

export function useIconSize(
  baseOrKey?: number | IconSizeKey
): number | UseIconSizeReturn {
  const { responsive } = useTheme();
  const { width } = useWindowDimensions();
  const tabletMultiplier =
    getDeviceType(width) !== 'mobile' ? TABLET_ICON_SCALE : 1;

  const scale = (base: number) =>
    PixelRatio.roundToNearestPixel(
      ResponsiveSize.spacing(base, width) * tabletMultiplier
    );

  // useIconSize(20) or useIconSize(18)
  if (typeof baseOrKey === 'number') {
    return scale(baseOrKey);
  }

  // useIconSize('md') or useIconSize('lg')
  if (typeof baseOrKey === 'string') {
    return responsive.iconSize[baseOrKey];
  }

  // useIconSize() - full return object
  return {
    xs: responsive.iconSize.xs,
    sm: responsive.iconSize.sm,
    md: responsive.iconSize.md,
    lg: responsive.iconSize.lg,
    xl: responsive.iconSize.xl,
    '2xl': responsive.iconSize['2xl'],
    size: scale,
  };
}
