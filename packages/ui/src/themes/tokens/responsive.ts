/**
 * Responsive sizing utilities
 * Provides responsive scaling based on device width
 * Reference width: 480px (typical mobile width)
 */

import { Dimensions, PixelRatio, Platform } from 'react-native';

// Screen dimensions
const REFERENCE_WIDTH = 480;
const SCREEN_WIDTH = Dimensions.get('window').width;

/**
 * ResponsiveSize utility object
 * Scales values proportionally based on device width
 * Platform-aware: uses 1:1 scaling for web, proportional for native
 */
export const ResponsiveSize = {
  /**
   * Calculate responsive width value
   * Scales proportionally based on device width
   * @param width - Width value to scale
   * @returns Scaled width value
   */
  width: (width: number): number => {
    if (Platform.OS === 'web') return width;
    const tempWidth = SCREEN_WIDTH * (width / REFERENCE_WIDTH);
    return PixelRatio.roundToNearestPixel(tempWidth);
  },

  /**
   * Calculate responsive font size
   * Scales font proportionally based on device width
   * @param size - Font size to scale
   * @returns Scaled font size
   */
  fontSize: (size: number): number => {
    if (Platform.OS === 'web') return size;
    const tempSize = SCREEN_WIDTH * (size / REFERENCE_WIDTH);
    return PixelRatio.roundToNearestPixel(tempSize);
  },

  /**
   * Calculate responsive height
   * Scales proportionally based on device width
   * @param height - Height value to scale
   * @returns Scaled height value
   */
  height: (height: number): number => {
    if (Platform.OS === 'web') return height;
    const tempHeight = SCREEN_WIDTH * (height / REFERENCE_WIDTH);
    return PixelRatio.roundToNearestPixel(tempHeight);
  },

  /**
   * Calculate responsive spacing/padding
   * Scales proportionally based on device width
   * @param space - Spacing value to scale
   * @returns Scaled spacing value
   */
  spacing: (space: number): number => {
    if (Platform.OS === 'web') return space;
    const tempSpace = SCREEN_WIDTH * (space / REFERENCE_WIDTH);
    return PixelRatio.roundToNearestPixel(tempSpace);
  },

  /**
   * Get reference width for calculations
   * @returns Reference width constant (480px)
   */
  getReferenceWidth: (): number => REFERENCE_WIDTH,

  /**
   * Get current screen width
   * @returns Current device screen width
   */
  getScreenWidth: (): number => SCREEN_WIDTH,
} as const;
