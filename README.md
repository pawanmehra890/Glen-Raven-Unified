# Glen Raven Monorepo

A unified monorepo containing the Glen Raven web application (React) and mobile application (React Native).

## Structure

```
glen_raven/
├── apps/
│   ├── web/          # React Web App (Vite + React 19)
│   └── mobile/       # React Native App (Expo)
├── packages/
│   ├── shared/       # Shared business logic, types, utils
│   ├── ui/           # Cross-platform UI primitives
│   └── config/       # Shared ESLint & TypeScript configs
└── ...
```

## Getting Started

### Prerequisites

- Node.js >= 20.0.0
- pnpm >= 9.0.0

### Installation

```bash
# Install pnpm if not already installed
npm install -g pnpm

# Install dependencies
pnpm install
```

### Development

```bash
# Run all apps in development mode
pnpm dev

# Run only web app
pnpm dev:web

# Run only mobile app
pnpm dev:mobile
```

### Building

```bash
# Build all packages and apps
pnpm build

# Build only web
pnpm build:web
```

### Linting

```bash
pnpm lint
```

## Packages

### @glen-raven/shared

Shared business logic, TypeScript types, constants, and utility functions used across web and mobile.

### @glen-raven/ui

Cross-platform UI primitives with shared logic and platform-specific implementations.

### @glen-raven/config

Shared configuration presets for ESLint and TypeScript.

## Apps

### @glen-raven/web

React 19 web application built with Vite, Tailwind CSS 4, and shadcn/ui.

### @glen-raven/mobile

React Native mobile application built with Expo.
