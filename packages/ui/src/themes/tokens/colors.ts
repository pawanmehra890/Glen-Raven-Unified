// Design tokens - Color definitions
// Single source of truth for both web and mobile

export const lightColors = {
  background: '#FFFFFF',
  foreground: '#000000',

  primary: '#01176A',
  'primary-foreground': '#FFFFFF',
  secondary: '#012080',
  'secondary-foreground': '#FFFFFF',
  tertiary: '#036FED',
  'tertiary-foreground': '#FFFFFF',
  destructive: '#D3114526',
  'destructive-foreground': '#DC2626',

  'input-border': '#CBD5E1',
  'input-placeholder': '#71717A',
  'input-text': '#111827',
  'input-label': '#1A1A1A',

  overlay: '#00000033',

  'login-subtitle': '#5C6288',
} as const;

export const darkColors = {
  primary: '#01176A',
  'primary-foreground': '#FFFFFF',
  secondary: '#012080',
  'secondary-foreground': '#FFFFFF',
  tertiary: '#036FED',
  'tertiary-foreground': '#FFFFFF',
} as const;

export type ColorPalette = typeof lightColors | typeof darkColors;
export type ThemeMode = 'light' | 'dark' | 'system';
