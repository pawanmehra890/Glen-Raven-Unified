// Design tokens - Color definitions
// Single source of truth for both web and mobile

export const lightColors = {
  primary: "#01176A",
  "primary-foreground": "#FFFFFF",
  secondary: "#012080",
  "secondary-foreground": "#FFFFFF",
  tertiary: "#036FED",
  "tertiary-foreground": "#FFFFFF",
  "login-subtitle": "#5C6288",
  "input-label": "#1A1A1A",
} as const;

export const darkColors = {
  primary: "#01176A",
  "primary-foreground": "#FFFFFF",
  secondary: "#012080",
  "secondary-foreground": "#FFFFFF",
  tertiary: "#036FED",
  "tertiary-foreground": "#FFFFFF",
} as const;

export type ColorPalette = typeof lightColors | typeof darkColors;
export type ThemeMode = "light" | "dark" | "system";
