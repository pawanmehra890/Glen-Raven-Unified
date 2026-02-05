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
        'foreground-default': 'var(--color-foreground-default)',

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

        'destructive-text-color': 'var(--color-muted-foreground)',
        'destructive-background': 'var(--color-background-muted)',
        'subtle-foreground': 'var(--color-subtle-foreground)',
        'border-subtle': 'var(--color-border-subtle)',
        splashbg: 'var(--color-app-splash-bg)',
        'muted-foreground-text': 'var( --color-muted-foreground)',
        gray: 'var(--color-gray-text)',
        'muted-text': 'var(--color-app-text-muted)',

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
