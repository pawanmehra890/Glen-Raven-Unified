/**
 * Design tokens and theming
 * Central export point for all theme-related values
 * Used across web (CSS variables) and mobile (style objects)
 *
 * Structure:
 * - tokens/: Core design tokens (colors, responsive, typography, spacing, utilities)
 * - native/: React Native specific implementations (ThemeProvider, useTheme)
 * - utils/: Helper utilities (generateCss)
 */

// Export all tokens
export * from './tokens';

// Export mobile theme utilities
export { ThemeProvider } from './native/ThemeProvider.native';
export { useTheme } from './native/useTheme.native';
export { useResponsive } from './native/useResponsive.native';
export { useIconSize } from './native/useIconSize.native';
export type { UseResponsiveReturn } from './native/useResponsive.native';
export type {
  UseIconSizeReturn,
  IconSizeKey,
} from './native/useIconSize.native';

// Re-export specific types for convenience
export type { ColorPalette, ThemeMode } from './tokens/colors';
export type { Typography } from './tokens/typography';
export type { Spacing, BorderRadius } from './tokens/spacing';
export type { Shadows, Animation } from './tokens/utilities';
