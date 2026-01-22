# Assets Structure Guide

## Overview

This document defines where to store different types of assets in the Glen Raven monorepo.

---

## Directory Structure

```
packages/ui/src/
├── assets/
│   ├── images/          ← Shared images (logos, illustrations)
│   ├── fonts/           ← Custom fonts
│   └── README.md        ← This file
├── icons/               ← Universal SVG icon components
└── components/shared/Svg/  ← SVG wrapper (internal)
```

---

## 1. Icons (SVG Components)

**Location:** `packages/ui/src/icons/`

**Use for:** Icons that need to be styled programmatically (color, size changes).

**Format:** TypeScript/TSX components using the universal SVG wrapper.

### Example:

```tsx
// packages/ui/src/icons/UserIcon.tsx
import { Svg, Path, Circle } from "../components/shared/Svg";

interface IconProps {
  size?: number | string;
  color?: string;
  className?: string;
}

export const UserIcon = ({
  size = 24,
  color = "currentColor",
  className,
}: IconProps) => (
  <Svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="2"
    // @ts-ignore
    className={className}
  >
    <Circle cx="12" cy="8" r="4" />
    <Path d="M6 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2" />
  </Svg>
);
```

### Usage in Web:

```tsx
import { UserIcon } from "@glen-raven/ui/icons";

<UserIcon size={32} color="#3b82f6" />;
```

### Usage in Mobile:

```tsx
import { UserIcon } from "@glen-raven/ui/icons";

<UserIcon size={32} color="#3b82f6" />;
```

---

## 2. Images (Shared Assets)

**Location:** `packages/ui/src/assets/images/`

**Use for:** Logos, illustrations, hero images, product photos.

**Format:** PNG, JPG, WebP, SVG (non-interactive).

### Structure:

```
packages/ui/src/assets/images/
├── logo.png
├── logo-dark.png
├── hero-banner.jpg
└── illustrations/
    ├── empty-state.svg
    └── success.svg
```

### Export Pattern:

```typescript
// packages/ui/src/assets/images/index.ts
export { default as logo } from "./logo.png";
export { default as logoDark } from "./logo-dark.png";
export { default as heroBanner } from "./hero-banner.jpg";
```

### Usage in Web:

```tsx
import { logo } from "@glen-raven/ui/assets/images";

<img src={logo} alt="Glen Raven Logo" />;
```

### Usage in Mobile:

```tsx
import { logo } from "@glen-raven/ui/assets/images";
import { Image } from "react-native";

<Image source={logo} style={{ width: 100, height: 50 }} />;
```

---

## 3. Fonts

**Location:** `packages/ui/src/assets/fonts/`

**Use for:** Custom typography (brand fonts).

**Format:** TTF, OTF, WOFF, WOFF2.

### Structure:

```
packages/ui/src/assets/fonts/
├── Inter-Regular.ttf
├── Inter-Bold.ttf
└── index.ts
```

### Web Setup:

```css
/* apps/web/src/index.css */
@font-face {
  font-family: "Inter";
  src: url("@glen-raven/ui/assets/fonts/Inter-Regular.ttf");
  font-weight: 400;
}
```

### Mobile Setup:

```typescript
// apps/mobile/app/_layout.tsx
import { useFonts } from "expo-font";

useFonts({
  "Inter-Regular": require("@glen-raven/ui/assets/fonts/Inter-Regular.ttf"),
});
```

---

## 4. App-Specific Assets

**Location:** `apps/web/public/` or `apps/mobile/assets/`

**Use for:** Assets that are ONLY used in one platform.

### Examples:

- Favicons (Web only)
- App icons (Mobile only)
- Platform-specific splash screens
- Marketing images for a specific platform

---

## Decision Matrix

| Asset Type         | Shared? | Location                         | Import As   |
| ------------------ | ------- | -------------------------------- | ----------- |
| **Icons** (styled) | ✅ Yes  | `packages/ui/src/icons/`         | Component   |
| **Logos**          | ✅ Yes  | `packages/ui/src/assets/images/` | Image file  |
| **Illustrations**  | ✅ Yes  | `packages/ui/src/assets/images/` | Image file  |
| **Fonts**          | ✅ Yes  | `packages/ui/src/assets/fonts/`  | Font file   |
| **Favicon**        | ❌ No   | `apps/web/public/`               | Static file |
| **App Icon**       | ❌ No   | `apps/mobile/assets/`            | Static file |

---

## Best Practices

### 1. Optimize Images

- Use WebP for photos (smaller size)
- Use SVG for illustrations (scalable)
- Compress PNGs with tools like TinyPNG

### 2. Naming Conventions

- Use kebab-case: `user-avatar.png`
- Be descriptive: `empty-cart-illustration.svg`
- Include variants: `logo-light.png`, `logo-dark.png`

### 3. Size Guidelines

- Icons: 24x24, 32x32, 48x48 (provide multiple sizes)
- Logos: Max 200KB
- Hero images: Max 500KB (compressed)

### 4. Accessibility

- Always provide `alt` text for images
- Use semantic icon names (`UserIcon` not `Icon1`)

---

## Migration Checklist

When moving assets from `glen_raven_web`:

- [ ] Icons → Convert to universal SVG components in `packages/ui/src/icons/`
- [ ] Logos → Move to `packages/ui/src/assets/images/`
- [ ] Fonts → Move to `packages/ui/src/assets/fonts/`
- [ ] Favicons → Keep in `apps/web/public/`
- [ ] Update all import paths to use `@glen-raven/ui`
