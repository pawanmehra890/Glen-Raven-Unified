import { useState, useEffect } from 'react';
import { RouterProvider } from 'react-router-dom';
import { router } from './router';

type ThemeMode = 'light' | 'dark' | 'system';

function App() {
  const [themeMode, _setThemeMode] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem('theme-mode');
    return (saved as ThemeMode) || 'system';
  });

  const [, setIsDark] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const applyTheme = () => {
      if (themeMode === 'dark') {
        root.classList.add('dark');
        setIsDark(true);
      } else if (themeMode === 'light') {
        root.classList.remove('dark');
        setIsDark(false);
      } else {
        // system mode
        if (mediaQuery.matches) {
          root.classList.add('dark');
          setIsDark(true);
        } else {
          root.classList.remove('dark');
          setIsDark(false);
        }
      }
    };

    applyTheme();
    localStorage.setItem('theme-mode', themeMode);

    const handler = () => {
      if (themeMode === 'system') {
        applyTheme();
      }
    };

    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, [themeMode]);

  return <RouterProvider router={router} />;
}

export default App;
