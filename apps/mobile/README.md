# Glen Raven Mobile App

React Native mobile application built with Expo.

## Development

```bash
# From monorepo root
pnpm dev:mobile

# Or from this directory
pnpm start
```

## Running on devices

```bash
# iOS Simulator
pnpm ios

# Android Emulator
pnpm android
```

## Workspace Packages

This app uses the following workspace packages:

- `@glen-raven/shared` - Shared types, utils, hooks, and API client
- `@glen-raven/ui` - Cross-platform UI primitives and design tokens
- `@glen-raven/config` - ESLint and TypeScript presets

## Project Structure

```
src/
├── App.tsx           # Main app component with navigation
├── screens/          # Screen components
│   ├── HomeScreen.tsx
│   └── LoginScreen.tsx
├── components/       # Reusable components
└── navigation/       # Navigation configuration
```
