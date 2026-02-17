import { createContext, useState, useEffect, useMemo, ReactNode } from 'react';
import { useColorScheme, useWindowDimensions } from 'react-native';
import { lightColors, darkColors, type ColorPalette } from '../tokens/colors';
import { createResponsiveTokens } from '../tokens/responsive';
import type { ResponsiveTokens } from '../tokens/responsive';

type ThemeMode = 'light' | 'dark' | 'system';

export interface ThemeContextValue {
  mode: ThemeMode;
  colors: ColorPalette;
  isDark: boolean;
  setMode: (mode: ThemeMode) => void;
  /** Responsive tokens (spacing, typography, padding, margin) - update on resize/rotation */
  responsive: ResponsiveTokens;
}

export const ThemeContext = createContext<ThemeContextValue | undefined>(
  undefined
);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const systemColorScheme = useColorScheme();
  const { width } = useWindowDimensions();
  const [mode, setMode] = useState<ThemeMode>('system');
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (mode === 'system') {
      setIsDark(systemColorScheme === 'dark');
    } else {
      setIsDark(mode === 'dark');
    }
  }, [mode, systemColorScheme]);

  const colors: ColorPalette = isDark ? darkColors : lightColors;

  const responsive = useMemo(() => createResponsiveTokens(width), [width]);

  const value = useMemo(
    () => ({ mode, colors, isDark, setMode, responsive }),
    [mode, colors, isDark, responsive]
  );

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};
