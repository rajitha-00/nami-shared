import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { ThemeProvider, darken, getContrastRatio, lighten } from '@mui/material/styles';
import type { ThemeOptions } from '@mui/material/styles';
import { STORAGE_KEYS } from '../constants/storage-keys';
import { createHotelOsTheme, type ThemeMode } from './createHotelOsTheme';
import { initViewportKeyboardAdapter } from './viewportKeyboard';

const HEX_COLOR_PATTERN = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;

const readStoredBrandColor = (): string | null => {
  if (typeof window === 'undefined') return null;
  const val = window.localStorage.getItem('hotelos.brand_color');
  return val && HEX_COLOR_PATTERN.test(val) ? val : null;
};

export interface ThemeModeContextValue {
  mode: ThemeMode;
  toggleMode: () => void;
  setMode: (mode: ThemeMode) => void;
}

const ThemeModeContext = createContext<ThemeModeContextValue | null>(null);

const readInitialMode = (): ThemeMode => {
  if (typeof window === 'undefined') return 'light';
  const stored = window.localStorage.getItem(STORAGE_KEYS.THEME_MODE);
  if (stored === 'light' || stored === 'dark') return stored;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

export interface ThemeModeProviderProps {
  children: ReactNode;
  /**
   * Per-app theme overrides forwarded to {@link createHotelOsTheme}.
   * Pass a function to derive different overrides per mode (light/dark).
   */
  overrides?: ThemeOptions | ((mode: ThemeMode) => ThemeOptions);
}

/**
 * Provides light/dark switching backed by localStorage and prefers-color-scheme.
 * Automatically synchronizes `data-theme` attribute for MotionUI design tokens.
 * Apps pinned to a single mode (Super Admin) skip this and use
 * `createHotelOsTheme('light')` with MUI's ThemeProvider directly.
 */
export const ThemeModeProvider = ({ children, overrides }: ThemeModeProviderProps) => {
  const [mode, setModeState] = useState<ThemeMode>(readInitialMode);
  const [brandColor, setBrandColor] = useState<string | null>(readStoredBrandColor);

  useEffect(() => {
    const syncBrand = () => setBrandColor(readStoredBrandColor());
    window.addEventListener('storage', syncBrand);
    window.addEventListener('hotelos:brand-updated', syncBrand);
    return () => {
      window.removeEventListener('storage', syncBrand);
      window.removeEventListener('hotelos:brand-updated', syncBrand);
    };
  }, []);

  useEffect(() => initViewportKeyboardAdapter(), []);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-theme', mode);
      if (mode === 'dark') {
        document.documentElement.classList.add('mui-dark');
      } else {
        document.documentElement.classList.remove('mui-dark');
      }
    }
  }, [mode]);

  const setMode = useCallback((next: ThemeMode) => {
    setModeState(next);
    window.localStorage.setItem(STORAGE_KEYS.THEME_MODE, next);
  }, []);

  const toggleMode = useCallback(() => {
    setModeState((prev) => {
      const next = prev === 'light' ? 'dark' : 'light';
      window.localStorage.setItem(STORAGE_KEYS.THEME_MODE, next);
      return next;
    });
  }, []);

  const value = useMemo(() => ({ mode, toggleMode, setMode }), [mode, toggleMode, setMode]);
  const theme = useMemo(() => {
    const baseOverrides = typeof overrides === 'function' ? overrides(mode) : overrides;
    const mergedOverrides: ThemeOptions | undefined =
      brandColor && !baseOverrides?.palette?.primary
        ? {
            ...baseOverrides,
            palette: {
              ...baseOverrides?.palette,
              primary: {
                main: brandColor,
                dark: darken(brandColor, mode === 'light' ? 0.18 : 0.28),
                light: lighten(brandColor, mode === 'light' ? 0.28 : 0.18),
                contrastText: getContrastRatio(brandColor, '#FFFFFF') >= 4.5 ? '#FFFFFF' : '#0B0D12',
              },
            },
          }
        : baseOverrides;
    return createHotelOsTheme(mode, mergedOverrides);
  }, [mode, overrides, brandColor]);

  return (
    <ThemeModeContext.Provider value={value}>
      <ThemeProvider theme={theme}>{children}</ThemeProvider>
    </ThemeModeContext.Provider>
  );
};

export const useThemeMode = (): ThemeModeContextValue => {
  const ctx = useContext(ThemeModeContext);
  if (!ctx) {
    throw new Error('useThemeMode must be used within a ThemeModeProvider');
  }
  return ctx;
};
