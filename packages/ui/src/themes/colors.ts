// Design tokens - Color definitions
// Single source of truth for both web and mobile

export const lightColors = {
  primary: '#036fed',
  secondary: '#9333EA',
  tertiary: '#10B981',
  background: '#000000',
  surface: '#F9FAFB',
  text: '#1F2937',
  textSecondary: '#6B7280',
  border: '#E5E7EB',
  error: '#EF4444',
  success: '#10B981',
  warning: '#F59E0B',
} as const;

export const darkColors = {
  primary: '#60A5FA',
  secondary: '#A78BFA',
  tertiary: '#34D399',
  background: '#FFFF00',
  surface: '#1F2937',
  text: '#F9FAFB',
  textSecondary: '#9CA3AF',
  border: '#374151',
  error: '#F87171',
  success: '#34D399',
  warning: '#FBBF24',
} as const;

export type ColorPalette = typeof lightColors | typeof darkColors;
export type ThemeMode = 'light' | 'dark' | 'system';
