# Glen Raven - Coding Conventions & Standards

A guide for maintaining consistency and production-quality code across the monorepo.

---

## Table of Contents

1. [Monorepo Code Separation](#monorepo-code-separation)
2. [File & Folder Naming](#file--folder-naming)
3. [Code Naming](#code-naming)
4. [Function & Component Style](#function--component-style)
5. [Component Structure](#component-structure)
6. [TypeScript Guidelines](#typescript-guidelines)
7. [Styling Conventions](#styling-conventions)
8. [Testing Standards](#testing-standards)
9. [Git Conventions](#git-conventions)
10. [Import Order](#import-order)

---

## Monorepo Code Separation

### Overview

```
glen-raven/
├── packages/               ← SHARED CODE (platform-agnostic)
│   ├── shared/             ← Business logic, types, utils
│   ├── ui/                 ← Headless UI primitives
│   └── config/             ← ESLint, TypeScript configs
│
└── apps/                   ← PLATFORM-SPECIFIC CODE
    ├── web/                ← React web UI only
    └── mobile/             ← React Native UI only
```

### packages/shared - Business Logic

**✅ BELONGS HERE:**

- Types/Interfaces: `User`, `Order`, `ApiResponse`, `Product`
- Constants: `ROUTES`, `API_CONFIG`, `VALIDATION_RULES`
- Utilities: `formatDate()`, `formatCurrency()`, `validateEmail()`
- Business Logic: `calculateOrderTotal()`, `isUserEligible()`
- API Client: `apiRequest()`, `authApi.login()`
- Validation Schemas: Zod/Yup schemas
- State Logic: Zustand stores (logic only, no persistence)

**❌ DOES NOT BELONG:**

- React components with JSX
- Platform-specific storage (localStorage, AsyncStorage)
- Platform-specific navigation

```typescript
// ✅ Good - packages/shared/src/utils/order.ts
export const calculateOrderTotal = (items: OrderItem[]): number => {
    return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
};

// ❌ Bad - Don't put React components in shared
export const LoginButton = () => {
    return <button>Login</button>; // This belongs in apps/
};
```

---

### packages/ui - Design System

**✅ BELONGS HERE:**

- Design Tokens: `colors`, `spacing`, `typography`, `shadows`
- Headless Hooks: `useButton()`, `useModal()`, `useToggle()`
- Theme Types: `Theme`, `ColorScheme`

**❌ DOES NOT BELONG:**

- Styled components (use tokens in apps instead)
- Platform-specific components

```typescript
// ✅ Good - packages/ui/src/themes/index.ts
export const colors = {
  primary: { 500: "#3b82f6", 600: "#2563eb" },
  gray: { 100: "#f3f4f6", 900: "#111827" },
} as const;

// ✅ Good - packages/ui/src/primitives/useButton.ts
export const useButton = ({ disabled, loading, onClick }: UseButtonProps) => {
  return {
    isDisabled: disabled || loading,
    buttonProps: { disabled, onClick, "aria-busy": loading },
  };
};
```

### Export Convention

**✅ Use inline exports (export const):**

```typescript
// ✅ Good - Inline export (preferred)
export const lightColors = { ... };
export const darkColors = { ... };
export const ThemeProvider = ({ children }) => { ... };
```

**Why inline exports:**

- Clearer intent - immediately obvious what's exported
- Better for tree-shaking - bundlers can optimize better
- Less maintenance - no need to remember to add to export list
- Modern convention - standard in React/TypeScript projects

**❌ Avoid export at end (unless renaming):**

```typescript
// ❌ Avoid - Export at end
const lightColors = { ... };
const darkColors = { ... };

export { lightColors, darkColors }; // Extra step to maintain
```

**✅ Exception - Use export at end when renaming:**

```typescript
// ✅ Good - When you need to rename exports
const internalColors = { ... };
export { internalColors as colors };
```

---

### apps/web - React Web Application

**✅ BELONGS HERE:**

- React Components: `LoginForm.tsx`, `UserProfile.tsx`
- Page Components: `pages/auth/login.tsx`, `pages/dashboard.tsx`
- Layouts: `DashboardLayout.tsx`, `AuthLayout.tsx`
- Web-specific Hooks: `useLocalStorage()`, `useMediaQuery()`
- Routing: React Router config
- Styling: Tailwind classes, CSS modules
- Web APIs: `localStorage`, `fetch`, `WebSocket`

---

### apps/mobile - React Native Application

**✅ BELONGS HERE:**

- RN Components: `LoginScreen.tsx`, `UserCard.tsx`
- Screen Components: `app/index.tsx`, `app/login.tsx`
- Navigation: Expo Router / React Navigation
- Mobile-specific Hooks: `useAsyncStorage()`, `usePushNotifications()`
- Native Modules: Camera, Biometrics, Push notifications
- Styling: `StyleSheet.create()`

---

### Import Rules

```typescript
// ✅ Apps CAN import from packages
import { User } from "@glen-raven/shared/types";
import { formatDate } from "@glen-raven/shared/utils";
import { colors } from "@glen-raven/ui/themes";

// ❌ Packages CANNOT import from apps
import { LoginForm } from "@glen-raven/web"; // WRONG!

// ❌ Packages CANNOT import platform-specific code
import AsyncStorage from "@react-native-async-storage"; // WRONG in shared!
```

---

## File & Folder Naming

### Files

| Type       | Convention        | Example                  |
| ---------- | ----------------- | ------------------------ |
| Components | PascalCase        | `UserProfile.tsx`        |
| Hooks      | camelCase + use   | `useAuth.ts`             |
| Utilities  | camelCase         | `formatDate.ts`          |
| Constants  | camelCase         | `config.ts`              |
| Tests      | \*.test.ts(x)     | `utils.test.ts`          |
| Styles     | Same as component | `UserProfile.module.css` |
| Config     | lowercase.dots    | `vite.config.ts`         |

### Folders

| Type              | Convention  | Example               |
| ----------------- | ----------- | --------------------- |
| Feature folders   | kebab-case  | `user-profile/`       |
| Component folders | kebab-case  | `button/`, `modal/`   |
| Shared folders    | lowercase   | `utils/`, `hooks/`    |
| Test folders      | `__tests__` | `__tests__/`          |
| Route folders     | kebab-case  | `auth/`, `dashboard/` |

---

## Code Naming

### Variables & Functions

```typescript
// ✅ Good
const userName = "John";
const isLoading = true;
const hasPermission = false;

const getUserById = (id: string) => {};
const handleSubmit = () => {};
const validateEmail = (email: string) => {};

// ❌ Bad
const user_name = "John";
const loading = true; // Not clear it's boolean
```

### Constants

```typescript
// ✅ SCREAMING_SNAKE_CASE for true constants
const MAX_RETRY_COUNT = 3;
const API_BASE_URL = "https://api.example.com";

// ✅ Object constants with as const
export const ROUTES = {
  HOME: "/",
  LOGIN: "/auth/login",
} as const;
```

### Types & Interfaces

```typescript
// ✅ PascalCase
interface User {}
interface UserResponse {}
type UserRole = "admin" | "user";

// ❌ Bad
interface IUser {} // No I prefix
interface user {} // Not PascalCase
```

### Event Handlers

```typescript
// ✅ 'handle' prefix for internal, 'on' for props
const handleClick = () => {};
const handleSubmit = () => {};

interface ButtonProps {
  onClick?: () => void;
  onHover?: () => void;
}
```

---

## Function & Component Style

### Use Arrow Functions

**Components:**

```typescript
// ✅ Good
const UserProfile = ({ user, className }: UserProfileProps) => {
    const [isEditing, setIsEditing] = useState(false);

    return (
        <div className={className}>
            {user.name}
        </div>
    );
};

// ❌ Avoid
function UserProfile({ user }) {
    return <div>{user.name}</div>;
}
```

**Hooks:**

```typescript
// ✅ Good
const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);

  const login = async (credentials: LoginCredentials) => {
    // ...
  };

  return { user, login };
};
```

**Utility Functions:**

```typescript
// ✅ Good
export const formatDate = (date: Date): string => {
  return format(date, "MMM d, yyyy");
};

// ✅ Short one-liners with implicit return
export const capitalize = (str: string): string =>
  str.charAt(0).toUpperCase() + str.slice(1);

export const isEmpty = (arr: unknown[]): boolean => arr.length === 0;
```

**Event Handlers:**

```typescript
const LoginForm = () => {
    const [email, setEmail] = useState('');

    const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setEmail(e.target.value);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
    };

    return (
        <form onSubmit={handleSubmit}>
            <input value={email} onChange={handleEmailChange} />
        </form>
    );
};
```

### Style Summary

| Code Type  | Style                      | Example                             |
| ---------- | -------------------------- | ----------------------------------- |
| Components | `const X = () => {}`       | `const Button = () => <button />`   |
| Hooks      | `const useX = () => {}`    | `const useAuth = () => { ... }`     |
| Utils      | `const x = () => {}`       | `const formatDate = () => { ... }`  |
| Handlers   | `const handleX = () => {}` | `const handleClick = () => { ... }` |

---

## Component Structure

```typescript
// 1. Imports (grouped and ordered)
import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui';
import { useAuth } from '@/hooks';
import type { UserProfileProps } from './types';

// 2. Type definitions
interface Props extends UserProfileProps {
    className?: string;
}

// 3. Component
export const UserProfile = ({ user, className }: Props) => {
    // 3a. State
    const [isEditing, setIsEditing] = useState(false);

    // 3b. Hooks
    const { isAuthenticated } = useAuth();

    // 3c. Derived values
    const fullName = `${user.firstName} ${user.lastName}`;

    // 3d. Effects
    useEffect(() => { /* ... */ }, []);

    // 3e. Event handlers
    const handleEdit = () => {
        setIsEditing(true);
    };

    // 3f. Render
    return (
        <div className={className}>
            {/* ... */}
        </div>
    );
};
```

---

## TypeScript Guidelines

### Types vs Interfaces

```typescript
// Types for unions
type Status = "idle" | "loading" | "error" | "success";

// Interfaces for objects
interface User {
  id: string;
  name: string;
}
```

### Avoid `any`

```typescript
// ✅ Good
const parseData = <T>(data: unknown): T => {};

// ❌ Bad
const parseData = (data: any) => {};
```

### Use `as const`

```typescript
const config = {
  apiUrl: "https://api.example.com",
} as const;
```

---

## Styling Conventions

### Tailwind CSS (Web)

```tsx
// ✅ Good - Use cn() utility for conditional classes
import { cn } from "@/lib/utils";

const Button = ({ variant, className }: Props) => {
  return (
    <button
      className={cn(
        "px-4 py-2 rounded-md font-medium",
        variant === "primary" && "bg-blue-500 text-white",
        variant === "secondary" && "bg-gray-200 text-gray-800",
        className,
      )}
    />
  );
};
```

### React Native (Mobile)

```tsx
// ✅ Good - StyleSheet at bottom of file
import { StyleSheet, View, Text } from "react-native";
import { colors, spacing } from "@glen-raven/ui/themes";

const UserCard = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>User</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: spacing[4],
    backgroundColor: colors.white,
    borderRadius: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.gray[900],
  },
});
```

---

## Testing Standards

### File Structure

```
src/
├── utils/
│   ├── formatDate.ts
│   └── __tests__/
│       └── formatDate.test.ts
```

### Test Naming

```typescript
// ✅ Good - Descriptive
it("should return true when email is valid", () => {});
it("should throw error when user is not found", () => {});

// ❌ Bad
it("works", () => {});
it("test email", () => {});
```

---

## Git Conventions

### Branch Naming

```
feature/user-authentication
bugfix/fix-header-scroll
hotfix/critical-security-patch
chore/update-dependencies
```

### Commit Messages

```
feat(auth): add login with Google OAuth
fix(ui): correct button alignment on mobile
docs(readme): update installation steps
test(utils): add tests for formatDate
chore(deps): update React to v19
```

| Type       | Description                     |
| ---------- | ------------------------------- |
| `feat`     | New feature                     |
| `fix`      | Bug fix                         |
| `docs`     | Documentation only              |
| `refactor` | Code change without fix/feature |
| `test`     | Adding/updating tests           |
| `chore`    | Build, deps, config changes     |

---

## Import Order

```typescript
// 1. React/Framework
import React, { useState } from "react";

// 2. External libraries
import { format } from "date-fns";

// 3. Workspace packages
import { formatCurrency } from "@glen-raven/shared/utils";
import { colors } from "@glen-raven/ui/themes";

// 4. Internal imports
import { Button } from "@/components/ui";

// 5. Relative imports
import { UserAvatar } from "./UserAvatar";

// 6. Styles (last)
import styles from "./UserProfile.module.css";
```

---

## Quick Reference

| Item       | Convention              | Example                        |
| ---------- | ----------------------- | ------------------------------ |
| Components | `const X = () => {}`    | `const UserProfile = () => {}` |
| Hooks      | `const useX = () => {}` | `const useAuth = () => {}`     |
| Utils      | `const x = () => {}`    | `const formatDate = () => {}`  |
| Constants  | SCREAMING_SNAKE         | `MAX_RETRIES`                  |
| Types      | PascalCase              | `User`, `UserProps`            |
| Folders    | kebab-case              | `user-profile/`                |
| Handlers   | handle prefix           | `handleClick`                  |
| Booleans   | is/has/can              | `isLoading`                    |
| Tests      | \*.test.ts(x)           | `utils.test.ts`                |
