/** @type {import('tailwindcss').Config} */

export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
    '!./src/**/*.native.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Base colors
        background: 'var(--color-background)',
        foreground: 'var(--color-foreground)',

        text: 'var(--color-text)',
        'text-foreground': 'var(--color-text-foreground)',

        border: 'var(--color-border)',

        // Tier-based colors
        primary: 'var(--color-primary)',
        'primary-foreground': 'var(--color-primary-foreground)',
        secondary: 'var(--color-secondary)',
        'secondary-foreground': 'var(--color-secondary-foreground)',
        tertiary: 'var(--color-tertiary)',
        'tertiary-foreground': 'var(--color-tertiary-foreground)',
        destructive: 'var(--color-destructive)',
        'destructive-foreground': 'var(--color-destructive-foreground)',
        success: 'var(--color-success)',
        'success-foreground': 'var(--color-success-foreground)',
        warning: 'var(--color-warning)',
        'warning-foreground': 'var(--color-warning-foreground)',
        gray: 'var(--color-gray)',
        'gray-foreground': 'var(--color-gray-foreground)',

        // Semantic colors
        'input-border': 'var(--color-input-border)',
        'input-placeholder': 'var(--color-input-placeholder)',
        'input-text': 'var(--color-input-text)',
        'input-label': 'var(--color-input-label)',

        // Overlay and effects
        overlay: 'var(--color-overlay)',

        'login-subtitle': 'var(--color-login-subtitle)',
      },
    },
  },
  plugins: [],
};
