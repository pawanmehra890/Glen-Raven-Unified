// Design tokens - Color definitions
// Single source of truth for both web and mobile

export const lightColors = {
  primary: '#036fed',
  secondary: '#9333EA',
  tertiary: '#036FED',
  background: '#000000',
  surface: '#F9FAFB',
  text: '#FFFFFF',
  textSecondary: '#6B7280',
  border: '#E5E7EB',
  error: '#EF4444',
  success: '#10B981',
  warning: '#F59E0B',
} as const;

export const darkColors = {
  primary: '#60A5FA',
  secondary: '#A78BFA',
  tertiary: '#036FED',
  background: '#FFFF00',
  surface: '#1F2937',
  text: '#FFFFFF',
  textSecondary: '#9CA3AF',
  border: '#374151',
  error: '#F87171',
  success: '#34D399',
  warning: '#FBBF24',
} as const;

export type ColorPalette = typeof lightColors | typeof darkColors;
export type ThemeMode = 'light' | 'dark' | 'system';
