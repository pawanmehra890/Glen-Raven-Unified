// Design tokens - Color definitions
// Single source of truth for both web and mobile

export const lightColors = {
  // ==========================================
  // WEB
  // ==========================================

  // --- Web Base Colors ---
  background: '#FFFFFF',
  foreground: '#000000',
  text: '#000000',
  'text-foreground': '#FFFFFF',
  'foreground-default': '#111827', // gray-900
  'background-muted': '#F9FAFB', // gray-50
  'muted-foreground': '#374151', // gray-700
  'subtle-foreground': '#707070', // custom gray text
  'border-subtle': '#E0E0E0', // light border
  primary: '#01176A',
  'primary-foreground': '#FFFFFF',
  secondary: '#012080',
  'secondary-foreground': '#FFFFFF',
  tertiary: '#036FED',
  'tertiary-foreground': '#FFFFFF',
  destructive: '#D3114526',
  'destructive-foreground': '#DC2626',
  success: '#22C55E',
  'success-foreground': '#FFFFFF',
  warning: '#FBBF24',
  'warning-foreground': '#FFFFFF',
  gray: '#6B7280',
  'gray-foreground': '#FFFFFF',
  border: '#E5E7EB',
  'gray-text': '#52525B',

  // --- Web Component Colors ---
  'input-border': '#CBD5E1',
  'input-placeholder': '#71717A',
  'input-text': '#111827',
  'input-label': '#1A1A1A',
  'login-subtitle': '#5C6288',
  overlay: '#00000033',

  // ==========================================
  // APP (Mobile)
  // ==========================================

  // --- App Base Colors ---
  'gust-bg-default': '#DAE2EA',
  'app-primary': '#001A4D',
  'app-primary-dark': '#1E3A8A',
  'app-secondary': '#E8E8E8',
  'app-bg': '#FFFFFF',
  'app-bg-paper': '#F7F9FC',
  'app-bg-error': '#FFF0F3',
  accountyet: '#A6AAC5',
  placeHolderColor: '#777C9B',
  'term-Condition-txt-Color': '#2A3150',
  textInputBgColor: '#F2F3F7',
  'bg-gust-bg': '#010E23',
  'new-arrival-bg': '#00C40A',
  'trivantage-bg': '#D41246',

  // --- App Component Colors ---
  // Button
  'app-button-primary-bg': '#001A4D',
  'app-button-secondary-bg': '#E8E8E8',
  'app-button-text-light': '#FAFAFA',
  'app-button-text-dark': '#333333',
  'app-button-primary-dark': '#00012B',
  'app-button-primary-light': '#000391',

  // TextInput
  'app-input-border': '#E4E9F2',
  'app-input-border-focused': '#0A185B',
  'app-input-border-error': '#FF3D71',
  'app-input-bg-error': '#FFF0F3',
  'app-input-text': '#333333',
  'app-input-placeholder': '#999999',

  // CheckBox
  'app-checkbox-border': '#D0D0D0',
  'app-checkbox-bg-checked': '#001A4D',
  'app-checkbox-label': '#333333',

  // LoginScreen
  'app-login-title': '#333333',
  'app-login-subtitle': '#666666',
  'app-login-link': '#0A185B',

  // SplashScreen
  'app-splash-bg': '#FFFFFF',

  //profile screen
  'app-danger': '#D31145',
  'app-text-on-primary-muted': '#C7C7C7',
  'app-icon-bg': '#F5F6F8',
  'app-border-subtle': '#E4E4E7',
  'app-text-muted': '#71717A',

  // My List
  'app-warning-bg': '#FFF9501C',
  'app-warning-text': '#FFAE00',
  'app-list-items-bg': '#CDCDCD29',
  'app-image-placeholder-bg': '#D9D9D9',
  'app-badge-bg': '#D3114517',
  'app-badge-text': '#D31145',
  'app-text-muted-my-list': '#737373',
  'app-divider': '#C5C8DB',
  'app-danger-text': '#FF0000',

  // Security / Switch (pill track + white rounded thumb)
  'app-switch-thumb-on': '#FFFFFF',
  'app-switch-thumb-off': '#FFFFFF',
  'app-switch-track': '#00012B1A',
  'app-switch-track-on': '#001A4D',
  'app-switch-track-off': '#E2E4E8',
  'app-last-login-bg': '#E6E6E6',
  'app-input-bg': '#F9FAFB',
  'app-input-border-focus': '#0A185B',
  'app-icon-default': '#222B45',
  // Orders (Empty state)
  'app-orders-empty-title': '#0F172A',
  'app-orders-empty-subtitle': '#64748B',

  // Banner text
  'app-banner-title': '#FFFFFFCC',
  'app-banner-subtitle': '#FFFFFF',

  // Orders (Filter chips)
  'app-orders-chip-selected-bg': '#00012B',
  'app-orders-chip-selected-text': '#FFFFFF',
  'app-orders-chip-unselected-bg': '#FFFFFF',
  'app-orders-chip-unselected-text': '#475569',
  'app-orders-chip-unselected-border': '#E2E8F0',

  // Shadow: 0px 1px 2px 0px #0000000D
  // Using it as a color token so we never hardcode shadow colors in screens.
  'app-orders-chip-shadow': '#0000000D',
  // Orders - Cards
  'app-orders-card-bg': '#FFFFFF',
  'app-orders-card-divider': '#E2E8F0',
  'app-orders-card-shadow': '#0000000D',

  // Orders - Card texts
  'app-orders-card-label': '#64748B',
  'app-orders-card-title': '#0F172A',

  // Orders - Status pills
  'app-order-status-shipped-bg': '#E7EFFC',
  'app-order-status-shipped-text': '#00012B',

  'app-order-status-ready-bg': '#E7F4E9',
  'app-order-status-ready-text': '#1E4620',
  // Orders - Images row
  'app-orders-more-tile-bg': '#F1F5F9',
  'app-orders-image-placeholder-bg': '#E2E8F0',
  // Order status info card
  'app-surface-subtle': '#F8FAFC', // bg for info card
  'app-text-secondary': '#334155', // text color
  // Order pickup info card (UPDATED)
  'app-order-pickup-bg': '#F0FDF480', // background
  'app-order-pickup-border': '#DCFCE7', // border
  'app-order-pickup-text': '#065F46', // text
  'app-order-status-partial-text': '#D97706',
} as const;

export const darkColors = {
  // ==========================================
  // WEB
  // ==========================================

  // --- Web Base Colors ---
  background: '#FFFFFF',
  foreground: '#000000',
  'foreground-default': '#111827', // gray-900
  'background-muted': '#F9FAFB', // gray-50
  'muted-foreground': '#374151', // gray-700
  'subtle-foreground': '#707070', // custom gray text
  'border-subtle': '#E0E0E0', // light border

  primary: '#01176A',
  'primary-foreground': '#FFFFFF',
  secondary: '#012080',
  'secondary-foreground': '#FFFFFF',
  tertiary: '#036FED',
  'tertiary-foreground': '#FFFFFF',
  destructive: '#D3114526',
  'destructive-foreground': '#d31145',

  // --- Web Component Colors ---
  'input-border': '#CBD5E1',
  'input-placeholder': '#71717A',
  'input-text': '#111827',
  'input-label': '#1A1A1A',
  'login-subtitle': '#5C6288',
  overlay: '#00000033',

  // ==========================================
  // APP (Mobile)
  // ==========================================

  // --- App Base Colors ---
  'gust-bg-default': '#DAE2EA',
  'app-primary': '#001A4D',
  'app-primary-dark': '#1E3A8A',
  'app-secondary': '#E8E8E8',
  'app-bg': '#FFFFFF',
  'app-bg-paper': '#F7F9FC',
  'app-bg-error': '#FFF0F3',
  accountyet: '#A6AAC5',
  placeHolderColor: '#777C9B',
  'term-Condition-txt-Color': '#2A3150',
  textInputBgColor: '#F2F3F7',
  'bg-gust-bg': '#010E23',
  'new-arrival-bg': '#00C40A',
  'trivantage-bg': '#D41246',
  // --- App Component Colors ---
  // Button
  'app-button-primary-bg': '#001A4D',
  'app-button-secondary-bg': '#E8E8E8',
  'app-button-text-light': '#FAFAFA',
  'app-button-text-dark': '#333333',
  'app-button-primary-dark': '#00012B',
  'app-button-primary-light': '#000391',

  // TextInput
  'app-input-border': '#E4E9F2',
  'app-input-border-focused': '#0A185B',
  'app-input-border-error': '#FF3D71',
  'app-input-bg-error': '#FFF0F3',
  'app-input-text': '#333333',
  'app-input-placeholder': '#999999',

  // CheckBox
  'app-checkbox-border': '#D0D0D0',
  'app-checkbox-bg-checked': '#001A4D',
  'app-checkbox-label': '#333333',

  // LoginScreen
  'app-login-title': '#333333',
  'app-login-subtitle': '#666666',
  'app-login-link': '#0A185B',

  // SplashScreen
  'app-splash-bg': '#FFFFFF',

  //profile screen
  'app-danger': '#D31145',
  'app-text-on-primary-muted': '#C7C7C7',
  'app-icon-bg': '#F5F6F8',
  'app-border-subtle': '#E4E4E7',
  'app-text-muted': '#71717A',

  // My List
  'app-warning-bg': '#FFF9501C',
  'app-warning-text': '#FFAE00',
  'app-list-items-bg': '#CDCDCD29',
  'app-image-placeholder-bg': '#D9D9D9',
  'app-badge-bg': '#D3114517',
  'app-badge-text': '#D31145',
  'app-text-muted-my-list': '#737373',
  'app-divider': '#C5C8DB',
  'app-danger-text': '#FF0000',

  // Security / Switch (pill track + white rounded thumb)
  'app-switch-thumb-on': '#FFFFFF',
  'app-switch-thumb-off': '#FFFFFF',
  'app-switch-track': '#00012B1A',
  'app-switch-track-on': '#001A4D',
  'app-switch-track-off': '#E2E4E8',
  'app-last-login-bg': '#E6E6E6',
  'app-input-bg': '#F9FAFB',
  'app-input-border-focus': '#0A185B',
  'app-icon-default': '#222B45',

  // Orders (Empty state)
  'app-orders-empty-title': '#0F172A',
  'app-orders-empty-subtitle': '#64748B',

  // Banner text
  'app-banner-title': '#FFFFFFCC',
  'app-banner-subtitle': '#FFFFFF',

  // Orders (Filter chips)
  'app-orders-chip-selected-bg': '#00012B',
  'app-orders-chip-selected-text': '#FFFFFF',
  'app-orders-chip-unselected-bg': '#FFFFFF',
  'app-orders-chip-unselected-text': '#475569',
  'app-orders-chip-unselected-border': '#E2E8F0',

  // Shadow: 0px 1px 2px 0px #0000000D
  // Using it as a color token so we never hardcode shadow colors in screens.
  'app-orders-chip-shadow': '#0000000D',
  // Orders - Cards
  'app-orders-card-bg': '#FFFFFF',
  'app-orders-card-divider': '#E2E8F0',
  'app-orders-card-shadow': '#0000000D',

  // Orders - Card texts
  'app-orders-card-label': '#64748B',
  'app-orders-card-title': '#0F172A',

  // Orders - Status pills
  'app-order-status-shipped-bg': '#E7EFFC',
  'app-order-status-shipped-text': '#00012B',

  'app-order-status-ready-bg': '#E7F4E9',
  'app-order-status-ready-text': '#1E4620',
  // Orders - Images row
  'app-orders-more-tile-bg': '#F1F5F9',
  'app-orders-image-placeholder-bg': '#E2E8F0',
  // Order status info card
  'app-surface-subtle': '#F8FAFC', // bg for info card
  'app-text-secondary': '#334155', // text color
  /// Order pickup info card (UPDATED)
  'app-order-pickup-bg': '#F0FDF480', // background
  'app-order-pickup-border': '#DCFCE7', // border
  'app-order-pickup-text': '#065F46', // text
  'app-order-status-partial-text': '#D97706',
} as const;

export type ColorPalette = typeof lightColors | typeof darkColors;
export type ThemeMode = 'light' | 'dark' | 'system';
