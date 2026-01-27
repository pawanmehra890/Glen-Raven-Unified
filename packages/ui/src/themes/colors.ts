// Design tokens - Color definitions
// Single source of truth for both web and mobile

export const lightColors = {
    primary: "#01176A",
    secondary: "#012080",
    tertiary: "#036FED",
} as const;

export const darkColors = {
    primary: "#01176A",
    secondary: "#012080",
    tertiary: "#036FED",
} as const;

export type ColorPalette = typeof lightColors | typeof darkColors;
export type ThemeMode = "light" | "dark" | "system";
