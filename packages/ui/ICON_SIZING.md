# Responsive Icon Sizing

Icons/SVGs scale automatically based on device type (mobile vs tablet) using `useIconSize` and responsive tokens.

## Usage

### Hook: `useIconSize`

```tsx
import { useIconSize } from '@glen-raven/ui/themes';

// Predefined size (xs: 12, sm: 16, md: 20, lg: 24, xl: 28, 2xl: 32)
const iconSize = useIconSize('md');
<MyIcon width={iconSize} height={iconSize} />

// Custom base size (scaled responsively)
const size = useIconSize(18);
<MyIcon width={size} height={size} />

// Full API - predefined tokens + scale function
const { md, lg, size } = useIconSize();
<MyIcon width={md} height={md} />
<MyIcon width={size(22)} height={size(22)} />
```

### Theme tokens

`responsive.iconSize` from `useTheme()` provides predefined sizes:

- `xs`: 12px base
- `sm`: 16px base
- `md`: 20px base
- `lg`: 24px base
- `xl`: 28px base
- `2xl`: 32px base

## Behavior

- **Mobile**: Base sizes with slight scaling
- **Tablet**: Proportionally larger (scale factor capped at 600px) + **20% boost** (`TABLET_ICON_SCALE = 1.2`) for better touch targets
- **Aspect ratio**: Always use same width and height for square icons
- **Pixel alignment**: Uses `PixelRatio.roundToNearestPixel` for sharp rendering

To adjust the tablet boost, change `TABLET_ICON_SCALE` in `packages/ui/src/themes/tokens/responsive.ts`.
