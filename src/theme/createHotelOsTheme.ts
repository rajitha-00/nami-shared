import { alpha, createTheme, type Theme, type ThemeOptions } from '@mui/material/styles';
import './augmentation';
import { AppleDialogTransition } from '../components/AppleDialogTransition';
import { BRAND, FONT_FAMILY, GREY, RADII, SEMANTIC, SHADOWS, SPACING_UNIT } from './tokens';

export type ThemeMode = 'light' | 'dark';

const buildPalette = (mode: ThemeMode): ThemeOptions['palette'] => ({
  mode,
  primary: {
    main: mode === 'light' ? BRAND.primary : BRAND.primaryLight,
    light: BRAND.primaryLight,
    dark: BRAND.primaryDark,
  },
  secondary: {
    main: mode === 'light' ? BRAND.secondary : BRAND.secondaryLight,
    light: BRAND.secondaryLight,
    dark: BRAND.secondaryDark,
  },
  success: SEMANTIC.success,
  warning: SEMANTIC.warning,
  error: SEMANTIC.error,
  info: SEMANTIC.info,
  grey: GREY,
  neutral: {
    main: GREY[500],
    light: GREY[300],
    dark: GREY[700],
    contrastText: '#FFFFFF',
  },
  background:
    mode === 'light'
      ? { default: GREY[50], paper: '#FFFFFF' }
      : { default: '#0F172A', paper: GREY[800] },
  text:
    mode === 'light'
      ? { primary: GREY[900], secondary: GREY[600], disabled: 'rgba(15, 23, 42, 0.42)' }
      : { primary: '#F8FAFC', secondary: '#94A3B8', disabled: 'rgba(248, 250, 252, 0.46)' },
  divider: mode === 'light' ? 'rgba(229, 229, 234, 0.8)' : 'rgba(51, 65, 85, 0.8)',
  action:
    mode === 'light'
      ? {
          hover: 'rgba(15, 23, 42, 0.04)',
          selected: 'rgba(15, 23, 42, 0.08)',
          disabled: 'rgba(15, 23, 42, 0.36)',
          disabledBackground: 'rgba(15, 23, 42, 0.08)',
        }
      : {
          hover: 'rgba(255, 255, 255, 0.06)',
          selected: 'rgba(255, 255, 255, 0.12)',
          disabled: 'rgba(248, 250, 252, 0.42)',
          disabledBackground: 'rgba(255, 255, 255, 0.08)',
        },
});

const buildComponents = (mode: ThemeMode): ThemeOptions['components'] => ({
  MuiCssBaseline: {
    styleOverrides: {
      ':root, html, body': {
        colorScheme: mode,
      },
      '@media print': {
        ':root, html, body': {
          colorScheme: 'light',
          backgroundColor: '#FFFFFF !important',
          color: '#0F172A !important',
        },
      },
    },
  },
  MuiButton: {
    defaultProps: { disableElevation: true },
    styleOverrides: {
      root: {
        textTransform: 'none',
        borderRadius: `${RADII.sm}px`,
        fontWeight: 600,
        fontSize: '0.8125rem',
        padding: '8px 16px',
        minHeight: 40,
        transition: 'all 0.15s cubic-bezier(0.16, 1, 0.3, 1)',
      },
      containedPrimary: ({ theme }: { theme: Theme }) => ({
        backgroundColor: theme.palette.primary.main,
        color: theme.palette.primary.contrastText || '#FFFFFF',
        boxShadow: 'none',
        '&:hover': {
          backgroundColor: theme.palette.primary.dark,
          boxShadow: 'none',
        },
      }),
      outlinedPrimary: ({ theme }: { theme: Theme }) => ({
        borderRadius: `${RADII.sm}px`,
        borderWidth: '0.5px',
        borderColor: alpha(theme.palette.primary.main, mode === 'light' ? 0.35 : 0.6),
        fontWeight: 600,
        '&:hover': {
          borderWidth: '0.5px',
          borderColor: theme.palette.primary.main,
        },
      }),
    },
  },
  MuiListItemButton: {
    styleOverrides: {
      root: ({ theme }: { theme: Theme }) => ({
        borderRadius: `${RADII.sm}px`,
        margin: '2px 4px',
        paddingTop: 6,
        paddingBottom: 6,
        paddingLeft: 10,
        paddingRight: 10,
        transition: 'all 0.15s cubic-bezier(0.16, 1, 0.3, 1)',
        '&.Mui-selected': {
          backgroundColor: alpha(theme.palette.primary.main, mode === 'light' ? 0.1 : 0.18),
          color: mode === 'light' ? theme.palette.primary.dark : theme.palette.primary.light,
          fontWeight: 600,
          boxShadow: 'none',
          '& .MuiListItemIcon-root': {
            color: mode === 'light' ? theme.palette.primary.dark : theme.palette.primary.light,
          },
          '&:hover': {
            backgroundColor: alpha(theme.palette.primary.main, mode === 'light' ? 0.16 : 0.24),
          },
        },
      }),
    },
  },
  MuiTextField: {
    defaultProps: { size: 'small', variant: 'outlined' },
    styleOverrides: {
      root: ({ theme }: { theme: Theme }) => ({
        '& .MuiOutlinedInput-root': {
          borderRadius: `${RADII.sm}px`,
          backgroundColor: mode === 'light' ? '#FFFFFF' : GREY[800],
          fontSize: '0.8125rem',
          fontWeight: 500,
          boxShadow: 'none',
          '& fieldset': {
            borderWidth: '0.5px',
            borderColor: mode === 'light' ? 'rgba(0, 0, 0, 0.10)' : 'rgba(255, 255, 255, 0.10)',
          },
          '&:hover fieldset': {
            borderColor: mode === 'light' ? 'rgba(0, 0, 0, 0.20)' : 'rgba(255, 255, 255, 0.24)',
          },
          '&.Mui-disabled': {
            backgroundColor: mode === 'light' ? 'rgba(15, 23, 42, 0.03)' : 'rgba(255, 255, 255, 0.03)',
            '& .MuiOutlinedInput-input': {
              WebkitTextFillColor: theme.palette.text.disabled,
            },
          },
          '&.Mui-focused': {
            boxShadow: mode === 'light' ? '0 0 0 2px rgba(15, 23, 42, 0.08)' : '0 0 0 2px rgba(255, 255, 255, 0.12)',
            '& fieldset': {
              borderColor: theme.palette.primary.main,
              borderWidth: '1px',
            },
          },
        },
      }),
    },
  },
  MuiInputLabel: {
    styleOverrides: {
      root: ({ theme }: { theme: Theme }) => ({
        color: theme.palette.text.secondary,
        '&.Mui-disabled': {
          color: theme.palette.text.disabled,
        },
      }),
    },
  },
  MuiAutocomplete: {
    styleOverrides: {
      paper: ({ theme }: { theme: Theme }) => ({
        backgroundColor: theme.palette.background.paper,
        color: theme.palette.text.primary,
        border: `0.5px solid ${theme.palette.divider}`,
        backgroundImage: 'none',
      }),
      listbox: ({ theme }: { theme: Theme }) => ({
        '& .MuiAutocomplete-option': {
          color: theme.palette.text.primary,
          '&[aria-selected="true"]': {
            backgroundColor: theme.palette.action.selected,
          },
          '&.Mui-focused': {
            backgroundColor: theme.palette.action.hover,
          },
        },
      }),
    },
  },
  MuiSelect: {
    styleOverrides: {
      root: {
        borderRadius: `${RADII.sm}px`,
        backgroundColor: mode === 'light' ? '#FFFFFF' : GREY[800],
        fontSize: '0.8125rem',
        fontWeight: 600,
      },
    },
  },
  MuiMenu: {
    styleOverrides: {
      paper: {
        borderRadius: `${RADII.md}px`,
        boxShadow: SHADOWS.raised,
        border: `0.5px solid ${mode === 'light' ? 'rgba(0, 0, 0, 0.08)' : 'rgba(255, 255, 255, 0.08)'}`,
        backdropFilter: 'blur(16px)',
        padding: '4px 0',
      },
    },
  },
  MuiMenuItem: {
    styleOverrides: {
      root: ({ theme }: { theme: Theme }) => ({
        borderRadius: `${RADII.xs}px`,
        margin: '1px 4px',
        padding: '5px 10px',
        fontSize: '0.8125rem',
        fontWeight: 500,
        '&.Mui-selected': {
          backgroundColor: alpha(theme.palette.primary.main, mode === 'light' ? 0.1 : 0.2),
          color: mode === 'light' ? theme.palette.primary.main : theme.palette.primary.light,
          fontWeight: 600,
        },
      }),
    },
  },
  MuiCard: {
    styleOverrides: {
      root: {
        borderRadius: `${RADII.lg}px`,
        border: `0.5px solid ${mode === 'light' ? 'rgba(15, 23, 42, 0.08)' : 'rgba(255, 255, 255, 0.08)'}`,
        boxShadow: mode === 'light' ? '0 1px 2px rgba(0, 0, 0, 0.03)' : '0 1px 2px rgba(0, 0, 0, 0.3)',
        backgroundImage: 'none',
      },
    },
  },
  MuiPaper: {
    styleOverrides: {
      rounded: {
        borderRadius: `${RADII.lg}px`,
      },
      outlined: {
        borderRadius: `${RADII.lg}px`,
        borderColor: mode === 'light' ? 'rgba(15, 23, 42, 0.08)' : 'rgba(255, 255, 255, 0.08)',
      },
    },
  },
  MuiDialog: {
    defaultProps: {
      TransitionComponent: AppleDialogTransition,
    },
    styleOverrides: {
      root: {
        '& .MuiBackdrop-root': {
          backgroundColor: mode === 'light' ? 'rgba(0, 0, 0, 0.40)' : 'rgba(0, 0, 0, 0.65)',
          backdropFilter: 'blur(4px)',
          WebkitBackdropFilter: 'blur(4px)',
        },
        'html[data-keyboard-open="true"] & .MuiDialog-container, html[data-compact-height="true"] & .MuiDialog-container': {
          alignItems: 'flex-start',
          paddingTop: 'max(4px, var(--app-vvk-offset-top, 0px))',
          overflowY: 'auto',
        },
        '@media (max-height: 540px)': {
          '& .MuiDialog-container': {
            alignItems: 'flex-start',
            paddingTop: 'max(4px, var(--app-vvk-offset-top, 0px))',
            overflowY: 'auto',
          },
          '& .MuiDialog-paper': {
            margin: '6px 12px',
            maxHeight: 'calc(var(--app-vh, 100dvh) - 12px)',
            display: 'flex',
            flexDirection: 'column',
            '& > form': {
              display: 'flex',
              flexDirection: 'column',
              flex: '1 1 auto',
              minHeight: 0,
              maxHeight: '100%',
              overflow: 'hidden',
            },
          },
        },
      },
      paper: {
        borderRadius: `${RADII.xl}px`,
        boxShadow: SHADOWS.overlay,
        border: `0.5px solid ${mode === 'light' ? 'rgba(15, 23, 42, 0.12)' : 'rgba(255, 255, 255, 0.12)'}`,
        overflow: 'hidden',
        'html[data-keyboard-open="true"] &, html[data-compact-height="true"] &': {
          margin: '6px 12px',
          maxHeight: 'calc(var(--app-vh, 100dvh) - 12px)',
          display: 'flex',
          flexDirection: 'column',
        },
        'html[data-keyboard-open="true"] & > form, html[data-compact-height="true"] & > form': {
          display: 'flex',
          flexDirection: 'column',
          flex: '1 1 auto',
          minHeight: 0,
          maxHeight: '100%',
          overflow: 'hidden',
        },
        '@media (max-height: 540px)': {
          margin: '6px 12px',
          maxHeight: 'calc(var(--app-vh, 100dvh) - 12px)',
          display: 'flex',
          flexDirection: 'column',
          '& > form': {
            display: 'flex',
            flexDirection: 'column',
            flex: '1 1 auto',
            minHeight: 0,
            maxHeight: '100%',
            overflow: 'hidden',
          },
        },
      },
    },
  },
  MuiDialogTitle: {
    styleOverrides: {
      root: {
        padding: '12px 16px',
        fontSize: '0.95rem',
        fontWeight: 700,
        borderBottom: `0.5px solid ${mode === 'light' ? 'rgba(0, 0, 0, 0.06)' : 'rgba(255, 255, 255, 0.06)'}`,
        'html[data-keyboard-open="true"] &, html[data-compact-height="true"] &': {
          padding: '8px 14px',
          flexShrink: 0,
        },
        '@media (max-height: 540px)': {
          padding: '8px 14px',
          flexShrink: 0,
        },
      },
    },
  },
  MuiDialogContent: {
    styleOverrides: {
      root: {
        padding: '14px 16px',
        overflowY: 'auto',
        WebkitOverflowScrolling: 'touch',
        overscrollBehavior: 'contain',
        'html[data-keyboard-open="true"] &, html[data-compact-height="true"] &': {
          padding: '10px 14px',
          flex: '1 1 auto',
          minHeight: 0,
        },
        '@media (max-height: 540px)': {
          padding: '10px 14px',
          flex: '1 1 auto',
          minHeight: 0,
        },
      },
    },
  },
  MuiDialogActions: {
    styleOverrides: {
      root: {
        padding: '10px 16px',
        borderTop: `0.5px solid ${mode === 'light' ? 'rgba(0, 0, 0, 0.06)' : 'rgba(255, 255, 255, 0.06)'}`,
        gap: 6,
        'html[data-keyboard-open="true"] &, html[data-compact-height="true"] &': {
          padding: '6px 14px',
          flexShrink: 0,
        },
        '@media (max-height: 540px)': {
          padding: '6px 14px',
          flexShrink: 0,
        },
      },
    },
  },
  MuiPopover: {
    styleOverrides: {
      paper: ({ theme }: { theme: Theme }) => ({
        backgroundColor: theme.palette.background.paper,
        color: theme.palette.text.primary,
        backgroundImage: 'none',
        border: `0.5px solid ${theme.palette.divider}`,
        'html[data-keyboard-open="true"] &, html[data-compact-height="true"] &': {
          maxHeight: 'calc(var(--app-vh, 100dvh) - 16px)',
        },
        '@media (max-height: 540px)': {
          maxHeight: 'calc(var(--app-vh, 100dvh) - 16px)',
        },
      }),
    },
  },
  MuiDrawer: {
    styleOverrides: {
      paper: {
        'html[data-keyboard-open="true"] &, html[data-compact-height="true"] &': {
          maxHeight: 'var(--app-vh, 100dvh)',
        },
      },
    },
  },
  MuiChip: {
    styleOverrides: {
      root: {
        borderRadius: `${RADII.xs}px`,
        fontWeight: 600,
        fontSize: '0.72rem',
        height: 22,
      },
    },
  },
  MuiTableCell: {
    styleOverrides: {
      root: {
        paddingTop: 5,
        paddingBottom: 5,
        paddingLeft: 10,
        paddingRight: 10,
        fontSize: '0.78rem',
        borderBottom: `0.5px solid ${mode === 'light' ? 'rgba(0, 0, 0, 0.06)' : 'rgba(255, 255, 255, 0.06)'}`,
      },
      head: {
        paddingTop: 6,
        paddingBottom: 6,
        fontWeight: 700,
        backgroundColor: mode === 'light' ? GREY[50] : GREY[800],
        color: mode === 'light' ? GREY[600] : GREY[400],
        whiteSpace: 'nowrap',
        borderBottom: `0.5px solid ${mode === 'light' ? 'rgba(0, 0, 0, 0.10)' : 'rgba(255, 255, 255, 0.10)'}`,
        fontSize: '0.72rem',
        letterSpacing: '0.04em',
        textTransform: 'uppercase',
      },
    },
  },
  MuiTooltip: {
    defaultProps: { arrow: true },
    styleOverrides: {
      tooltip: {
        borderRadius: '3px',
        fontSize: '0.72rem',
        fontWeight: 600,
        backgroundColor: mode === 'light' ? 'rgba(28, 28, 30, 0.94)' : '#1E293B',
        backdropFilter: 'blur(10px)',
        border: '0.5px solid rgba(255, 255, 255, 0.12)',
        boxShadow: '0 2px 8px rgba(0,0,0,0.12)',
        padding: '4px 8px',
      },
    },
  },
  MuiAlert: {
    styleOverrides: {
      root: {
        borderRadius: `${RADII.sm}px`,
        fontWeight: 600,
        fontSize: '0.8125rem',
        border: '0.5px solid transparent',
      },
    },
  },
});

const typography: ThemeOptions['typography'] = {
  fontFamily: FONT_FAMILY,
  h1: { fontSize: 34, fontWeight: 800, lineHeight: 1.2, letterSpacing: '-0.5px' },
  h2: { fontSize: 28, fontWeight: 800, lineHeight: 1.25, letterSpacing: '-0.4px' },
  h3: { fontSize: 24, fontWeight: 800, lineHeight: 1.3, letterSpacing: '-0.3px' },
  h4: { fontSize: 20, fontWeight: 800, lineHeight: 1.35, letterSpacing: '-0.2px' },
  h5: { fontSize: 18, fontWeight: 700, lineHeight: 1.4 },
  h6: { fontSize: 16, fontWeight: 700, lineHeight: 1.45 },
  subtitle1: { fontSize: 16, fontWeight: 600 },
  subtitle2: { fontSize: 14, fontWeight: 600 },
  body1: { fontSize: 16 },
  body2: { fontSize: 14 },
  button: { fontSize: 14, fontWeight: 700 },
  caption: { fontSize: 12, fontWeight: 500 },
  overline: { fontSize: 12, fontWeight: 700, letterSpacing: '0.08em' },
};

/**
 * Builds the NamiOS MUI theme for the given mode, deep-merging optional
 * per-app overrides. This is the single theming source for ALL NamiOS apps.
 */
const isPlainObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const mergeDeep = <T extends Record<string, unknown>>(target: T, source: Record<string, unknown>): T => {
  const result: Record<string, unknown> = { ...target };
  for (const [key, srcVal] of Object.entries(source)) {
    const tgtVal = result[key];
    if (isPlainObject(tgtVal) && isPlainObject(srcVal)) {
      result[key] = mergeDeep(tgtVal, srcVal);
    } else if (srcVal !== undefined) {
      result[key] = srcVal;
    }
  }
  return result as T;
};

export function createHotelOsTheme(mode: ThemeMode, overrides?: ThemeOptions): Theme {
  const safeMode: ThemeMode = mode === 'dark' ? 'dark' : 'light';
  const baseOptions: ThemeOptions & {
    cssVariables?: { colorSchemeSelector: string; cssVarPrefix: string };
  } = {
    cssVariables: {
      colorSchemeSelector: 'data-theme',
      cssVarPrefix: 'mui',
    },
    palette: buildPalette(safeMode),
    typography,
    shape: { borderRadius: RADII.md },
    spacing: SPACING_UNIT,
    components: buildComponents(safeMode),
    custom: {
      sidebarWidth: 260,
      topBarHeight: 64,
      cardShadow: SHADOWS.card,
      raisedShadow: SHADOWS.raised,
      overlayShadow: SHADOWS.overlay,
    },
  };

  try {
    const mergedOptions = overrides
      ? (mergeDeep(
          baseOptions as unknown as Record<string, unknown>,
          overrides as unknown as Record<string, unknown>,
        ) as ThemeOptions)
      : baseOptions;
    return createTheme(mergedOptions);
  } catch (err) {
    console.error('Failed to merge per-app theme overrides; using safe base theme.', err);
    return createTheme(baseOptions);
  }
}
