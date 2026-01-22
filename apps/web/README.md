# Glen Raven Web App

React web application built with Vite, React 19, Tailwind CSS 4, and shadcn/ui.

## Development

```bash
# From monorepo root
pnpm dev:web

# Or from this directory
pnpm dev
```

## Building

```bash
pnpm build
```

## Workspace Packages

This app uses the following workspace packages:

- `@glen-raven/shared` - Shared types, utils, and API client
- `@glen-raven/ui` - Cross-platform UI primitives
- `@glen-raven/config` - ESLint and TypeScript presets
