/**
 * useResponsive - Reactive dimensions and responsive tokens for mobile/tablet.
 * Use this when you need breakpoint checks or scaled values that update on resize/rotation.
 */

import { useWindowDimensions } from 'react-native';
import { useTheme } from './useTheme.native';
import { BREAKPOINTS, getDeviceType } from '../tokens/responsive';

export interface UseResponsiveReturn {
  /** Current window width */
  width: number;
  /** Current window height */
  height: number;
  /** True if width >= BREAKPOINTS.sm (600px) */
  isTablet: boolean;
  /** True if width < BREAKPOINTS.sm */
  isMobile: boolean;
  /** Device type: 'mobile' | 'tablet' | 'large' */
  deviceType: 'mobile' | 'tablet' | 'large';
  /** Responsive tokens (spacing, typography, padding, margin) for current width */
  responsive: ReturnType<typeof useTheme>['responsive'];
  /** Breakpoint constants for custom media queries */
  breakpoints: typeof BREAKPOINTS;
  /** Number of columns suggested for grid (e.g. 2 on mobile, 3–4 on tablet) */
  suggestedColumns: number;
}

export function useResponsive(): UseResponsiveReturn {
  const { width, height } = useWindowDimensions();
  const { responsive } = useTheme();
  const deviceType = getDeviceType(width);
  const isTablet = deviceType !== 'mobile';
  const isMobile = deviceType === 'mobile';

  const suggestedColumns =
    width >= BREAKPOINTS.lg ? 4 : width >= BREAKPOINTS.sm ? 3 : 2;

  return {
    width,
    height,
    isTablet,
    isMobile,
    deviceType,
    responsive,
    breakpoints: BREAKPOINTS,
    suggestedColumns,
  };
}
