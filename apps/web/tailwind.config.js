import {
  colors,
  borderRadius,
  spacing,
  typography,
  shadows,
} from "@glen-raven/ui/themes";

/** @type {import('tailwindcss').Config} */

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: colors.light.primary,
        dark_primary: colors.dark.primary,
        secondary: colors.secondary,
        tertiary: colors.tertiary,
        success: colors.success,
        warning: colors.warning,
        white: colors.white,
        black: colors.black,
        transparent: colors.transparent,
      },
      fontFamily: {
        sans: typography.fontFamily.sans,
      },
      fontSize: {
        xs: `${typography.fontSize.xs}px`,
        sm: `${typography.fontSize.sm}px`,
        base: `${typography.fontSize.base}px`,
        lg: `${typography.fontSize.lg}px`,
        xl: `${typography.fontSize.xl}px`,
        "2xl": `${typography.fontSize["2xl"]}px`,
        "3xl": `${typography.fontSize["3xl"]}px`,
        "4xl": `${typography.fontSize["4xl"]}px`,
        "5xl": `${typography.fontSize["5xl"]}px`,
      },
      fontWeight: {
        normal: typography.fontWeight.normal,
        medium: typography.fontWeight.medium,
        semibold: typography.fontWeight.semibold,
        bold: typography.fontWeight.bold,
      },
      lineHeight: {
        none: typography.lineHeight.none,
        tight: typography.lineHeight.tight,
        snug: typography.lineHeight.snug,
        normal: typography.lineHeight.normal,
        relaxed: typography.lineHeight.relaxed,
        loose: typography.lineHeight.loose,
      },
      spacing: Object.fromEntries(
        Object.entries(spacing).map(([key, value]) => [key, `${value}px`]),
      ),
      borderRadius: {
        none: `${borderRadius.none}px`,
        sm: `${borderRadius.sm}px`,
        DEFAULT: `${borderRadius.DEFAULT}px`,
        md: `${borderRadius.md}px`,
        lg: `${borderRadius.lg}px`,
        xl: `${borderRadius.xl}px`,
        "2xl": `${borderRadius["2xl"]}px`,
        "3xl": `${borderRadius["3xl"]}px`,
        full: `${borderRadius.full}px`,
      },
      boxShadow: {
        none: shadows.none,
        sm: shadows.sm,
        DEFAULT: shadows.DEFAULT,
        md: shadows.md,
        lg: shadows.lg,
        xl: shadows.xl,
        "2xl": shadows["2xl"],
      },
    },
  },
  plugins: [],
};
