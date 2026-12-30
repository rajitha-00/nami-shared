import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { ThemeProvider, darken, getContrastRatio, lighten } from '@mui/material/styles';
import type { ThemeOptions } from '@mui/material/styles';
import { STORAGE_KEYS } from '../constants/storage-keys';
import { createHotelOsTheme, type ThemeMode } from './createHotelOsTheme';
import { ThemeErrorBoundary } from './ThemeErrorBoundary';
import { initViewportKeyboardAdapter } from './viewportKeyboard';

const HEX_COLOR_PATTERN = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;

const safeReadStorage = (key: string): string | null => {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
};

const safeWriteStorage = (key: string, value: string): void => {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Ignore storage quota or private-mode security errors.
  }
};

const safePrefersDark = (): boolean => {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
  try {
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  } catch {
    return false;
  }
};

const readStoredBrandColor = (): string | null => {
  const val = safeReadStorage('hotelos.brand_color');
  return val && HEX_COLOR_PATTERN.test(val) ? val : null;
};

export interface ThemeModeContextValue {
  mode: ThemeMode;
  toggleMode: () => void;
  setMode: (mode: ThemeMode) => void;
}

const ThemeModeContext = createContext<ThemeModeContextValue | null>(null);

const readInitialMode = (): ThemeMode => {
  const stored = safeReadStorage(STORAGE_KEYS.THEME_MODE);
  if (stored === 'light' || stored === 'dark') return stored;
  return safePrefersDark() ? 'dark' : 'light';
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
    const validMode: ThemeMode = next === 'dark' ? 'dark' : 'light';
    setModeState(validMode);
    safeWriteStorage(STORAGE_KEYS.THEME_MODE, validMode);
  }, []);

  const toggleMode = useCallback(() => {
    setModeState((prev) => {
      const next = prev === 'light' ? 'dark' : 'light';
      safeWriteStorage(STORAGE_KEYS.THEME_MODE, next);
      return next;
    });
  }, []);

  const value = useMemo(() => ({ mode, toggleMode, setMode }), [mode, toggleMode, setMode]);
  const theme = useMemo(() => {
    let baseOverrides: ThemeOptions | undefined;
    try {
      baseOverrides = typeof overrides === 'function' ? overrides(mode) : overrides;
    } catch (err) {
      console.error('Failed to derive theme overrides; falling back to base theme.', err);
      baseOverrides = undefined;
    }
    const safeBrandColor =
      brandColor && HEX_COLOR_PATTERN.test(brandColor) ? brandColor : undefined;
    const mergedOverrides: ThemeOptions | undefined =
      safeBrandColor && !baseOverrides?.palette?.primary
        ? {
            ...baseOverrides,
            palette: {
              ...baseOverrides?.palette,
              primary: {
                main: safeBrandColor,
                dark: darken(safeBrandColor, mode === 'light' ? 0.18 : 0.28),
                light: lighten(safeBrandColor, mode === 'light' ? 0.28 : 0.18),
                contrastText:
                  getContrastRatio(safeBrandColor, '#FFFFFF') >= 4.5 ? '#FFFFFF' : '#0B0D12',
              },
            },
          }
        : baseOverrides;
    return createHotelOsTheme(mode, mergedOverrides);
  }, [mode, overrides, brandColor]);

  return (
    <ThemeErrorBoundary>
      <ThemeModeContext.Provider value={value}>
        <ThemeProvider theme={theme}>
          <ThemeErrorBoundary>{children}</ThemeErrorBoundary>
        </ThemeProvider>
      </ThemeModeContext.Provider>
    </ThemeErrorBoundary>
  );
};

export const useThemeMode = (): ThemeModeContextValue => {
  const ctx = useContext(ThemeModeContext);
  if (!ctx) {
    throw new Error('useThemeMode must be used within a ThemeModeProvider');
  }
  return ctx;
};
