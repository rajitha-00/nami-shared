'use strict';

var styles = require('@mui/material/styles');
var react = require('react');
var framerMotion = require('framer-motion');
var jsxRuntime = require('react/jsx-runtime');

// src/theme/tokens.ts
var BRAND = {
  primary: "#007AFF",
  // Apple System Blue
  primaryLight: "#3395FF",
  primaryDark: "#0051A8",
  secondary: "#5856D6",
  // Apple System Indigo
  secondaryLight: "#7A79E0",
  secondaryDark: "#403E99"
};
var GREY = {
  50: "#F2F2F7",
  // iOS System Background Light
  100: "#E5E5EA",
  // iOS System Fill / Border
  200: "#D1D1D6",
  // iOS Separator
  300: "#C7C7CC",
  // iOS Muted Border
  400: "#AEAEB2",
  // iOS Secondary Gray
  500: "#8E8E93",
  // iOS System Gray
  600: "#636366",
  // iOS Dark Secondary Text
  700: "#3A3A3C",
  // iOS Dark Gray
  800: "#2C2C2E",
  // iOS Dark Paper Fill
  900: "#1C1C1E"
  // iOS Primary Dark Text
};
var SEMANTIC = {
  success: { main: "#34C759", light: "#5DD37A", dark: "#248A3D" },
  // Apple Green
  warning: { main: "#FF9500", light: "#FFAB33", dark: "#C27100" },
  // Apple Orange
  error: { main: "#FF3B30", light: "#FF6259", dark: "#C42B24" },
  // Apple Red
  info: { main: "#007AFF", light: "#3395FF", dark: "#0051A8" }
  // Apple Blue
};
var SPACING_UNIT = 8;
var RADII = {
  none: 0,
  xs: 2,
  // compact controls, micro-badges, tags (1.5 - 2px)
  sm: 3,
  // buttons, form fields, dropdowns (2 - 3px)
  md: 4,
  // menus, popovers, grouped containers (3 - 4px)
  lg: 4,
  // cards, primary surfaces (capped at 4px micro-corner)
  xl: 4,
  // dialogs, drawers, modals (strictly capped at 4px)
  pill: 2
  // deprecated pill - flattened to 2px micro-tag
};
var BORDERS = {
  hairline: "0.5px solid rgba(0, 0, 0, 0.08)",
  subtle: "1px solid rgba(0, 0, 0, 0.07)",
  darkHairline: "0.5px solid rgba(255, 255, 255, 0.08)",
  darkSubtle: "1px solid rgba(255, 255, 255, 0.09)"
};
var OUTLINES = {
  panel: {
    light: "1px solid rgba(226, 232, 240, 0.85)",
    dark: "1px solid rgba(255, 255, 255, 0.08)"
  },
  card: {
    light: "0.5px solid rgba(15, 23, 42, 0.08)",
    dark: "0.5px solid rgba(255, 255, 255, 0.08)"
  },
  focus: {
    light: "0 0 0 2px rgba(15, 23, 42, 0.08)",
    dark: "0 0 0 2px rgba(255, 255, 255, 0.12)"
  }
};
var SHADOWS = {
  card: "0 1px 2px rgba(15, 23, 42, 0.03)",
  raised: "0 4px 12px rgba(15, 23, 42, 0.06)",
  overlay: "0 12px 28px rgba(15, 23, 42, 0.14)"
};
var MOTION = {
  micro: "150ms cubic-bezier(0.16, 1, 0.3, 1)",
  surface: "200ms cubic-bezier(0.16, 1, 0.3, 1)",
  overlay: "240ms cubic-bezier(0.16, 1, 0.3, 1)"
};
var FONT_FAMILY = [
  '"Quicksand"',
  "Inter",
  '"Noto Sans Sinhala"',
  '"Noto Sans Tamil"',
  '"Noto Sans SC"',
  "-apple-system",
  "BlinkMacSystemFont",
  '"Segoe UI"',
  "Roboto",
  "sans-serif"
].join(", ");
var AppleDialogTransition = react.forwardRef(
  function AppleDialogTransition2(props, ref) {
    const { in: inProp, onEnter, onEntered, onExit, onExited, children, ...other } = props;
    return /* @__PURE__ */ jsxRuntime.jsx(
      framerMotion.AnimatePresence,
      {
        mode: "wait",
        onExitComplete: () => {
          if (onExited) {
            onExited(null);
          }
        },
        children: inProp ? /* @__PURE__ */ jsxRuntime.jsx(
          framerMotion.motion.div,
          {
            ref,
            initial: {
              opacity: 0,
              filter: "blur(10px)",
              rotateY: 25,
              rotateX: 5,
              z: -100,
              transformPerspective: 500
            },
            animate: {
              opacity: 1,
              filter: "blur(0px)",
              rotateX: 0,
              rotateY: 0,
              z: 0,
              transition: {
                duration: 0.45,
                ease: [0.17, 0.67, 0.51, 1],
                opacity: {
                  duration: 0.35,
                  ease: "easeOut"
                }
              }
            },
            exit: {
              opacity: 0,
              filter: "blur(10px)",
              rotateY: 25,
              rotateX: 5,
              z: -100,
              transformPerspective: 500,
              transition: {
                duration: 0.25,
                ease: [0.67, 0.17, 0.62, 0.64]
              }
            },
            style: {
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "100%",
              height: "100%",
              transformPerspective: 500,
              transformStyle: "preserve-3d"
            },
            onAnimationStart: () => {
              if (inProp) {
                onEnter?.(null, true);
              } else {
                onExit?.(null);
              }
            },
            onAnimationComplete: () => {
              if (inProp) {
                onEntered?.(null, true);
              }
            },
            ...other,
            children
          }
        ) : null
      }
    );
  }
);

// src/theme/createHotelOsTheme.ts
var buildPalette = (mode) => ({
  mode,
  primary: {
    main: mode === "light" ? BRAND.primary : BRAND.primaryLight,
    light: BRAND.primaryLight,
    dark: BRAND.primaryDark
  },
  secondary: {
    main: mode === "light" ? BRAND.secondary : BRAND.secondaryLight,
    light: BRAND.secondaryLight,
    dark: BRAND.secondaryDark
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
    contrastText: "#FFFFFF"
  },
  background: mode === "light" ? { default: GREY[50], paper: "#FFFFFF" } : { default: "#0F172A", paper: GREY[800] },
  text: mode === "light" ? { primary: GREY[900], secondary: GREY[600], disabled: "rgba(15, 23, 42, 0.42)" } : { primary: "#F8FAFC", secondary: "#94A3B8", disabled: "rgba(248, 250, 252, 0.46)" },
  divider: mode === "light" ? "rgba(229, 229, 234, 0.8)" : "rgba(51, 65, 85, 0.8)",
  action: mode === "light" ? {
    hover: "rgba(15, 23, 42, 0.04)",
    selected: "rgba(15, 23, 42, 0.08)",
    disabled: "rgba(15, 23, 42, 0.36)",
    disabledBackground: "rgba(15, 23, 42, 0.08)"
  } : {
    hover: "rgba(255, 255, 255, 0.06)",
    selected: "rgba(255, 255, 255, 0.12)",
    disabled: "rgba(248, 250, 252, 0.42)",
    disabledBackground: "rgba(255, 255, 255, 0.08)"
  }
});
var buildComponents = (mode) => ({
  MuiCssBaseline: {
    styleOverrides: {
      ":root, html, body": {
        colorScheme: mode
      },
      "@media print": {
        ":root, html, body": {
          colorScheme: "light",
          backgroundColor: "#FFFFFF !important",
          color: "#0F172A !important"
        }
      }
    }
  },
  MuiButton: {
    defaultProps: { disableElevation: true },
    styleOverrides: {
      root: {
        textTransform: "none",
        borderRadius: `${RADII.sm}px`,
        fontWeight: 600,
        fontSize: "0.8125rem",
        padding: "8px 16px",
        minHeight: 40,
        transition: "all 0.15s cubic-bezier(0.16, 1, 0.3, 1)"
      },
      containedPrimary: ({ theme }) => ({
        backgroundColor: theme.palette.primary.main,
        color: theme.palette.primary.contrastText || "#FFFFFF",
        boxShadow: "none",
        "&:hover": {
          backgroundColor: theme.palette.primary.dark,
          boxShadow: "none"
        }
      }),
      outlinedPrimary: ({ theme }) => ({
        borderRadius: `${RADII.sm}px`,
        borderWidth: "0.5px",
        borderColor: styles.alpha(theme.palette.primary.main, mode === "light" ? 0.35 : 0.6),
        fontWeight: 600,
        "&:hover": {
          borderWidth: "0.5px",
          borderColor: theme.palette.primary.main
        }
      })
    }
  },
  MuiListItemButton: {
    styleOverrides: {
      root: ({ theme }) => ({
        borderRadius: `${RADII.sm}px`,
        margin: "2px 4px",
        paddingTop: 6,
        paddingBottom: 6,
        paddingLeft: 10,
        paddingRight: 10,
        transition: "all 0.15s cubic-bezier(0.16, 1, 0.3, 1)",
        "&.Mui-selected": {
          backgroundColor: styles.alpha(theme.palette.primary.main, mode === "light" ? 0.1 : 0.18),
          color: mode === "light" ? theme.palette.primary.dark : theme.palette.primary.light,
          fontWeight: 600,
          boxShadow: "none",
          "& .MuiListItemIcon-root": {
            color: mode === "light" ? theme.palette.primary.dark : theme.palette.primary.light
          },
          "&:hover": {
            backgroundColor: styles.alpha(theme.palette.primary.main, mode === "light" ? 0.16 : 0.24)
          }
        }
      })
    }
  },
  MuiTextField: {
    defaultProps: { size: "small", variant: "outlined" },
    styleOverrides: {
      root: ({ theme }) => ({
        "& .MuiOutlinedInput-root": {
          borderRadius: `${RADII.sm}px`,
          backgroundColor: mode === "light" ? "#FFFFFF" : GREY[800],
          fontSize: "0.8125rem",
          fontWeight: 500,
          boxShadow: "none",
          "& fieldset": {
            borderWidth: "0.5px",
            borderColor: mode === "light" ? "rgba(0, 0, 0, 0.10)" : "rgba(255, 255, 255, 0.10)"
          },
          "&:hover fieldset": {
            borderColor: mode === "light" ? "rgba(0, 0, 0, 0.20)" : "rgba(255, 255, 255, 0.24)"
          },
          "&.Mui-disabled": {
            backgroundColor: mode === "light" ? "rgba(15, 23, 42, 0.03)" : "rgba(255, 255, 255, 0.03)",
            "& .MuiOutlinedInput-input": {
              WebkitTextFillColor: theme.palette.text.disabled
            }
          },
          "&.Mui-focused": {
            boxShadow: mode === "light" ? "0 0 0 2px rgba(15, 23, 42, 0.08)" : "0 0 0 2px rgba(255, 255, 255, 0.12)",
            "& fieldset": {
              borderColor: theme.palette.primary.main,
              borderWidth: "1px"
            }
          }
        }
      })
    }
  },
  MuiInputLabel: {
    styleOverrides: {
      root: ({ theme }) => ({
        color: theme.palette.text.secondary,
        "&.Mui-disabled": {
          color: theme.palette.text.disabled
        }
      })
    }
  },
  MuiAutocomplete: {
    styleOverrides: {
      paper: ({ theme }) => ({
        backgroundColor: theme.palette.background.paper,
        color: theme.palette.text.primary,
        border: `0.5px solid ${theme.palette.divider}`,
        backgroundImage: "none"
      }),
      listbox: ({ theme }) => ({
        "& .MuiAutocomplete-option": {
          color: theme.palette.text.primary,
          '&[aria-selected="true"]': {
            backgroundColor: theme.palette.action.selected
          },
          "&.Mui-focused": {
            backgroundColor: theme.palette.action.hover
          }
        }
      })
    }
  },
  MuiSelect: {
    styleOverrides: {
      root: {
        borderRadius: `${RADII.sm}px`,
        backgroundColor: mode === "light" ? "#FFFFFF" : GREY[800],
        fontSize: "0.8125rem",
        fontWeight: 600
      }
    }
  },
  MuiMenu: {
    styleOverrides: {
      paper: {
        borderRadius: `${RADII.md}px`,
        boxShadow: SHADOWS.raised,
        border: `0.5px solid ${mode === "light" ? "rgba(0, 0, 0, 0.08)" : "rgba(255, 255, 255, 0.08)"}`,
        backdropFilter: "blur(16px)",
        padding: "4px 0"
      }
    }
  },
  MuiMenuItem: {
    styleOverrides: {
      root: ({ theme }) => ({
        borderRadius: `${RADII.xs}px`,
        margin: "1px 4px",
        padding: "5px 10px",
        fontSize: "0.8125rem",
        fontWeight: 500,
        "&.Mui-selected": {
          backgroundColor: styles.alpha(theme.palette.primary.main, mode === "light" ? 0.1 : 0.2),
          color: mode === "light" ? theme.palette.primary.main : theme.palette.primary.light,
          fontWeight: 600
        }
      })
    }
  },
  MuiCard: {
    styleOverrides: {
      root: {
        borderRadius: `${RADII.lg}px`,
        border: `0.5px solid ${mode === "light" ? "rgba(15, 23, 42, 0.08)" : "rgba(255, 255, 255, 0.08)"}`,
        boxShadow: mode === "light" ? "0 1px 2px rgba(0, 0, 0, 0.03)" : "0 1px 2px rgba(0, 0, 0, 0.3)",
        backgroundImage: "none"
      }
    }
  },
  MuiPaper: {
    styleOverrides: {
      rounded: {
        borderRadius: `${RADII.lg}px`
      },
      outlined: {
        borderRadius: `${RADII.lg}px`,
        borderColor: mode === "light" ? "rgba(15, 23, 42, 0.08)" : "rgba(255, 255, 255, 0.08)"
      }
    }
  },
  MuiDialog: {
    defaultProps: {
      TransitionComponent: AppleDialogTransition
    },
    styleOverrides: {
      root: {
        "& .MuiBackdrop-root": {
          backgroundColor: mode === "light" ? "rgba(0, 0, 0, 0.40)" : "rgba(0, 0, 0, 0.65)",
          backdropFilter: "blur(4px)",
          WebkitBackdropFilter: "blur(4px)"
        },
        'html[data-keyboard-open="true"] & .MuiDialog-container, html[data-compact-height="true"] & .MuiDialog-container': {
          alignItems: "flex-start",
          paddingTop: "max(4px, var(--app-vvk-offset-top, 0px))",
          overflowY: "auto"
        },
        "@media (max-height: 540px)": {
          "& .MuiDialog-container": {
            alignItems: "flex-start",
            paddingTop: "max(4px, var(--app-vvk-offset-top, 0px))",
            overflowY: "auto"
          },
          "& .MuiDialog-paper": {
            margin: "6px 12px",
            maxHeight: "calc(var(--app-vh, 100dvh) - 12px)",
            display: "flex",
            flexDirection: "column",
            "& > form": {
              display: "flex",
              flexDirection: "column",
              flex: "1 1 auto",
              minHeight: 0,
              maxHeight: "100%",
              overflow: "hidden"
            }
          }
        }
      },
      paper: {
        borderRadius: `${RADII.xl}px`,
        boxShadow: SHADOWS.overlay,
        border: `0.5px solid ${mode === "light" ? "rgba(15, 23, 42, 0.12)" : "rgba(255, 255, 255, 0.12)"}`,
        overflow: "hidden",
        'html[data-keyboard-open="true"] &, html[data-compact-height="true"] &': {
          margin: "6px 12px",
          maxHeight: "calc(var(--app-vh, 100dvh) - 12px)",
          display: "flex",
          flexDirection: "column"
        },
        'html[data-keyboard-open="true"] & > form, html[data-compact-height="true"] & > form': {
          display: "flex",
          flexDirection: "column",
          flex: "1 1 auto",
          minHeight: 0,
          maxHeight: "100%",
          overflow: "hidden"
        },
        "@media (max-height: 540px)": {
          margin: "6px 12px",
          maxHeight: "calc(var(--app-vh, 100dvh) - 12px)",
          display: "flex",
          flexDirection: "column",
          "& > form": {
            display: "flex",
            flexDirection: "column",
            flex: "1 1 auto",
            minHeight: 0,
            maxHeight: "100%",
            overflow: "hidden"
          }
        }
      }
    }
  },
  MuiDialogTitle: {
    styleOverrides: {
      root: {
        padding: "12px 16px",
        fontSize: "0.95rem",
        fontWeight: 700,
        borderBottom: `0.5px solid ${mode === "light" ? "rgba(0, 0, 0, 0.06)" : "rgba(255, 255, 255, 0.06)"}`,
        'html[data-keyboard-open="true"] &, html[data-compact-height="true"] &': {
          padding: "8px 14px",
          flexShrink: 0
        },
        "@media (max-height: 540px)": {
          padding: "8px 14px",
          flexShrink: 0
        }
      }
    }
  },
  MuiDialogContent: {
    styleOverrides: {
      root: {
        padding: "14px 16px",
        overflowY: "auto",
        WebkitOverflowScrolling: "touch",
        overscrollBehavior: "contain",
        'html[data-keyboard-open="true"] &, html[data-compact-height="true"] &': {
          padding: "10px 14px",
          flex: "1 1 auto",
          minHeight: 0
        },
        "@media (max-height: 540px)": {
          padding: "10px 14px",
          flex: "1 1 auto",
          minHeight: 0
        }
      }
    }
  },
  MuiDialogActions: {
    styleOverrides: {
      root: {
        padding: "10px 16px",
        borderTop: `0.5px solid ${mode === "light" ? "rgba(0, 0, 0, 0.06)" : "rgba(255, 255, 255, 0.06)"}`,
        gap: 6,
        'html[data-keyboard-open="true"] &, html[data-compact-height="true"] &': {
          padding: "6px 14px",
          flexShrink: 0
        },
        "@media (max-height: 540px)": {
          padding: "6px 14px",
          flexShrink: 0
        }
      }
    }
  },
  MuiPopover: {
    styleOverrides: {
      paper: ({ theme }) => ({
        backgroundColor: theme.palette.background.paper,
        color: theme.palette.text.primary,
        backgroundImage: "none",
        border: `0.5px solid ${theme.palette.divider}`,
        'html[data-keyboard-open="true"] &, html[data-compact-height="true"] &': {
          maxHeight: "calc(var(--app-vh, 100dvh) - 16px)"
        },
        "@media (max-height: 540px)": {
          maxHeight: "calc(var(--app-vh, 100dvh) - 16px)"
        }
      })
    }
  },
  MuiDrawer: {
    styleOverrides: {
      paper: {
        'html[data-keyboard-open="true"] &, html[data-compact-height="true"] &': {
          maxHeight: "var(--app-vh, 100dvh)"
        }
      }
    }
  },
  MuiChip: {
    styleOverrides: {
      root: {
        borderRadius: `${RADII.xs}px`,
        fontWeight: 600,
        fontSize: "0.72rem",
        height: 22
      }
    }
  },
  MuiTableCell: {
    styleOverrides: {
      root: {
        paddingTop: 5,
        paddingBottom: 5,
        paddingLeft: 10,
        paddingRight: 10,
        fontSize: "0.78rem",
        borderBottom: `0.5px solid ${mode === "light" ? "rgba(0, 0, 0, 0.06)" : "rgba(255, 255, 255, 0.06)"}`
      },
      head: {
        paddingTop: 6,
        paddingBottom: 6,
        fontWeight: 700,
        backgroundColor: mode === "light" ? GREY[50] : GREY[800],
        color: mode === "light" ? GREY[600] : GREY[400],
        whiteSpace: "nowrap",
        borderBottom: `0.5px solid ${mode === "light" ? "rgba(0, 0, 0, 0.10)" : "rgba(255, 255, 255, 0.10)"}`,
        fontSize: "0.72rem",
        letterSpacing: "0.04em",
        textTransform: "uppercase"
      }
    }
  },
  MuiTooltip: {
    defaultProps: { arrow: true },
    styleOverrides: {
      tooltip: {
        borderRadius: "3px",
        fontSize: "0.72rem",
        fontWeight: 600,
        backgroundColor: mode === "light" ? "rgba(28, 28, 30, 0.94)" : "#1E293B",
        backdropFilter: "blur(10px)",
        border: "0.5px solid rgba(255, 255, 255, 0.12)",
        boxShadow: "0 2px 8px rgba(0,0,0,0.12)",
        padding: "4px 8px"
      }
    }
  },
  MuiAlert: {
    styleOverrides: {
      root: {
        borderRadius: `${RADII.sm}px`,
        fontWeight: 600,
        fontSize: "0.8125rem",
        border: "0.5px solid transparent"
      }
    }
  }
});
var typography = {
  fontFamily: FONT_FAMILY,
  h1: { fontSize: 34, fontWeight: 800, lineHeight: 1.2, letterSpacing: "-0.5px" },
  h2: { fontSize: 28, fontWeight: 800, lineHeight: 1.25, letterSpacing: "-0.4px" },
  h3: { fontSize: 24, fontWeight: 800, lineHeight: 1.3, letterSpacing: "-0.3px" },
  h4: { fontSize: 20, fontWeight: 800, lineHeight: 1.35, letterSpacing: "-0.2px" },
  h5: { fontSize: 18, fontWeight: 700, lineHeight: 1.4 },
  h6: { fontSize: 16, fontWeight: 700, lineHeight: 1.45 },
  subtitle1: { fontSize: 16, fontWeight: 600 },
  subtitle2: { fontSize: 14, fontWeight: 600 },
  body1: { fontSize: 16 },
  body2: { fontSize: 14 },
  button: { fontSize: 14, fontWeight: 700 },
  caption: { fontSize: 12, fontWeight: 500 },
  overline: { fontSize: 12, fontWeight: 700, letterSpacing: "0.08em" }
};
var isPlainObject = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
var mergeDeep = (target, source) => {
  const result = { ...target };
  for (const [key, srcVal] of Object.entries(source)) {
    const tgtVal = result[key];
    if (isPlainObject(tgtVal) && isPlainObject(srcVal)) {
      result[key] = mergeDeep(tgtVal, srcVal);
    } else if (srcVal !== void 0) {
      result[key] = srcVal;
    }
  }
  return result;
};
function createHotelOsTheme(mode, overrides) {
  const safeMode = mode === "dark" ? "dark" : "light";
  const baseOptions = {
    cssVariables: {
      colorSchemeSelector: "data-theme",
      cssVarPrefix: "mui"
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
      overlayShadow: SHADOWS.overlay
    }
  };
  try {
    const mergedOptions = overrides ? mergeDeep(
      baseOptions,
      overrides
    ) : baseOptions;
    return styles.createTheme(mergedOptions);
  } catch (err) {
    console.error("Failed to merge per-app theme overrides; using safe base theme.", err);
    return styles.createTheme(baseOptions);
  }
}

// src/constants/storage-keys.ts
var STORAGE_KEYS = {
  AUTH_TOKEN: "hotelos.authToken",
  LOCALE: "hotelos.locale",
  THEME_MODE: "hotelos.themeMode",
  SIDEBAR_STATE: "hotelos.sidebarState",
  LIST_VIEW_MODE: "hotelos.listViewMode"
};
var ThemeErrorBoundary = class extends react.Component {
  constructor() {
    super(...arguments);
    this.state = {
      hasError: false,
      errorMessage: ""
    };
    this.handleRetry = () => {
      this.setState({ hasError: false, errorMessage: "" });
    };
    this.handleResetThemeAndReload = () => {
      try {
        window.localStorage.removeItem(STORAGE_KEYS.THEME_MODE);
        window.localStorage.removeItem("hotelos.brand_color");
        document.documentElement.setAttribute("data-theme", "light");
        document.documentElement.classList.remove("mui-dark");
      } catch {
      }
      this.props.onReset?.();
      try {
        window.location.reload();
      } catch {
        this.setState({ hasError: false, errorMessage: "" });
      }
    };
  }
  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      errorMessage: error?.message || "Unexpected rendering error"
    };
  }
  componentDidCatch(error, info) {
    console.error("Theme / UI boundary caught render error:", error, info);
  }
  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }
    const isDark = typeof document !== "undefined" && (document.documentElement.getAttribute("data-theme") === "dark" || document.documentElement.classList.contains("mui-dark"));
    return /* @__PURE__ */ jsxRuntime.jsx(
      "div",
      {
        role: "alert",
        style: {
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 24,
          backgroundColor: isDark ? "#0F172A" : "#F8FAFC",
          color: isDark ? "#F8FAFC" : "#0F172A",
          fontFamily: "Quicksand, Inter, system-ui, sans-serif"
        },
        children: /* @__PURE__ */ jsxRuntime.jsxs(
          "div",
          {
            style: {
              maxWidth: 440,
              width: "100%",
              padding: 24,
              borderRadius: 12,
              border: isDark ? "1px solid rgba(255,255,255,0.12)" : "1px solid rgba(15,23,42,0.12)",
              backgroundColor: isDark ? "#111827" : "#FFFFFF",
              textAlign: "center"
            },
            children: [
              /* @__PURE__ */ jsxRuntime.jsx("h2", { style: { margin: "0 0 8px", fontSize: "1.15rem", fontWeight: 700 }, children: this.props.fallbackTitle || "Something went wrong while rendering the interface" }),
              /* @__PURE__ */ jsxRuntime.jsx(
                "p",
                {
                  style: {
                    margin: "0 0 18px",
                    fontSize: "0.875rem",
                    color: isDark ? "#94A3B8" : "#475569"
                  },
                  children: this.state.errorMessage || "Please retry or reset display preferences."
                }
              ),
              /* @__PURE__ */ jsxRuntime.jsxs("div", { style: { display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }, children: [
                /* @__PURE__ */ jsxRuntime.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: this.handleRetry,
                    style: {
                      padding: "8px 16px",
                      borderRadius: 6,
                      border: isDark ? "1px solid rgba(255,255,255,0.2)" : "1px solid rgba(15,23,42,0.2)",
                      backgroundColor: "transparent",
                      color: isDark ? "#F8FAFC" : "#0F172A",
                      fontWeight: 600,
                      cursor: "pointer"
                    },
                    children: "Try Again"
                  }
                ),
                /* @__PURE__ */ jsxRuntime.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: this.handleResetThemeAndReload,
                    style: {
                      padding: "8px 16px",
                      borderRadius: 6,
                      border: "none",
                      backgroundColor: "#007AFF",
                      color: "#FFFFFF",
                      fontWeight: 600,
                      cursor: "pointer"
                    },
                    children: "Reset Theme & Reload"
                  }
                )
              ] })
            ]
          }
        )
      }
    );
  }
};

// src/theme/viewportKeyboard.ts
var NON_TEXT_INPUT_TYPES = /* @__PURE__ */ new Set([
  "button",
  "checkbox",
  "color",
  "file",
  "hidden",
  "image",
  "radio",
  "range",
  "reset",
  "submit"
]);
var isEditableElement = (el) => {
  if (!el || typeof HTMLElement === "undefined") return false;
  if (!(el instanceof HTMLElement)) {
    const tag2 = el.tagName?.toUpperCase();
    return tag2 === "INPUT" || tag2 === "TEXTAREA" || tag2 === "SELECT";
  }
  const tag = el.tagName.toUpperCase();
  if (tag === "TEXTAREA" || tag === "SELECT") return true;
  if (tag === "INPUT") {
    const inputType = (el.type || "text").toLowerCase();
    return !NON_TEXT_INPUT_TYPES.has(inputType);
  }
  if (el.isContentEditable || el.getAttribute("contenteditable") === "true") return true;
  const role = el.getAttribute("role");
  return role === "textbox" || role === "combobox" || role === "spinbutton";
};
var computeViewportKeyboardState = ({
  innerHeight,
  innerWidth,
  visualHeight,
  visualOffsetTop = 0,
  baselineHeight,
  editableFocused,
  compactThresholdPx = 540
}) => {
  const safeInner = Math.max(0, innerHeight);
  const safeVisual = typeof visualHeight === "number" && Number.isFinite(visualHeight) && visualHeight > 0 ? visualHeight : safeInner;
  const viewportHeight = Math.round(Math.min(safeInner || safeVisual, safeVisual));
  const offsetTop = Math.max(0, Math.round(visualOffsetTop));
  const shrunkFromInner = safeInner > 0 && safeVisual < safeInner * 0.78 && safeInner - safeVisual > 120;
  const effectiveBaseline = typeof baselineHeight === "number" && baselineHeight > 0 ? baselineHeight : safeInner;
  const shrunkFromBaseline = editableFocused && effectiveBaseline - viewportHeight > 120 && viewportHeight <= compactThresholdPx;
  const compactLandscapeFocus = editableFocused && innerWidth > innerHeight && viewportHeight > 0 && viewportHeight <= 480;
  const keyboardOpen = shrunkFromInner || shrunkFromBaseline || compactLandscapeFocus;
  const compactHeight = keyboardOpen || viewportHeight > 0 && viewportHeight <= compactThresholdPx;
  return {
    viewportHeight,
    offsetTop,
    keyboardOpen,
    compactHeight
  };
};
var scrollFocusedElementIntoView = (target) => {
  if (!target || !target.isConnected) return;
  if (typeof target.scrollIntoView !== "function") return;
  try {
    target.scrollIntoView({
      block: "center",
      inline: "nearest",
      behavior: "smooth"
    });
  } catch {
    target.scrollIntoView();
  }
};
var initViewportKeyboardAdapter = (options = {}) => {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return () => void 0;
  }
  const compactThresholdPx = options.compactThresholdPx ?? 540;
  const scrollDelayMs = options.scrollDelayMs ?? 150;
  const baselines = {
    landscape: 0,
    portrait: 0
  };
  let scrollTimer = null;
  let focusOutTimer = null;
  let wasKeyboardOpen = false;
  const sync = (triggerScrollIfNewlyOpen = false) => {
    const vv = window.visualViewport;
    const innerWidth = window.innerWidth;
    const innerHeight = window.innerHeight;
    const orientation = innerWidth >= innerHeight ? "landscape" : "portrait";
    const active = document.activeElement;
    const editableFocused = isEditableElement(active);
    if (!editableFocused) {
      const candidate = Math.max(innerHeight, vv?.height ?? 0);
      if (candidate > 0) {
        baselines[orientation] = Math.max(baselines[orientation], candidate);
      }
    }
    const state = computeViewportKeyboardState({
      innerHeight,
      innerWidth,
      visualHeight: vv?.height,
      visualOffsetTop: vv?.offsetTop,
      baselineHeight: baselines[orientation] || innerHeight,
      editableFocused,
      compactThresholdPx
    });
    const root = document.documentElement;
    if (state.viewportHeight > 0) {
      root.style.setProperty("--app-vh", `${state.viewportHeight}px`);
    }
    root.style.setProperty("--app-vvk-offset-top", `${state.offsetTop}px`);
    root.setAttribute("data-keyboard-open", state.keyboardOpen ? "true" : "false");
    root.setAttribute("data-compact-height", state.compactHeight ? "true" : "false");
    if (triggerScrollIfNewlyOpen && !wasKeyboardOpen && state.keyboardOpen && editableFocused) {
      scrollFocusedElementIntoView(active);
    }
    wasKeyboardOpen = state.keyboardOpen;
  };
  const handleViewportChange = () => sync(true);
  const handleFocusIn = (event) => {
    if (focusOutTimer) {
      clearTimeout(focusOutTimer);
      focusOutTimer = null;
    }
    const target = event.target instanceof Element ? event.target : document.activeElement;
    if (!isEditableElement(target)) {
      sync(false);
      return;
    }
    sync(false);
    if (scrollTimer) clearTimeout(scrollTimer);
    scrollTimer = setTimeout(() => {
      sync(false);
      if (document.activeElement === target) {
        const root = document.documentElement;
        const isOpenOrCompact = root.getAttribute("data-keyboard-open") === "true" || root.getAttribute("data-compact-height") === "true";
        if (isOpenOrCompact) {
          scrollFocusedElementIntoView(target);
        }
      }
    }, scrollDelayMs);
  };
  const handleFocusOut = () => {
    if (focusOutTimer) clearTimeout(focusOutTimer);
    focusOutTimer = setTimeout(() => sync(false), 120);
  };
  sync(false);
  window.addEventListener("resize", handleViewportChange);
  window.visualViewport?.addEventListener("resize", handleViewportChange);
  window.visualViewport?.addEventListener("scroll", handleViewportChange);
  document.addEventListener("focusin", handleFocusIn, true);
  document.addEventListener("focusout", handleFocusOut, true);
  return () => {
    if (scrollTimer) clearTimeout(scrollTimer);
    if (focusOutTimer) clearTimeout(focusOutTimer);
    window.removeEventListener("resize", handleViewportChange);
    window.visualViewport?.removeEventListener("resize", handleViewportChange);
    window.visualViewport?.removeEventListener("scroll", handleViewportChange);
    document.removeEventListener("focusin", handleFocusIn, true);
    document.removeEventListener("focusout", handleFocusOut, true);
  };
};
var HEX_COLOR_PATTERN = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;
var safeReadStorage = (key) => {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
};
var safeWriteStorage = (key, value) => {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, value);
  } catch {
  }
};
var safePrefersDark = () => {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return false;
  try {
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  } catch {
    return false;
  }
};
var readStoredBrandColor = () => {
  const val = safeReadStorage("hotelos.brand_color");
  return val && HEX_COLOR_PATTERN.test(val) ? val : null;
};
var ThemeModeContext = react.createContext(null);
var readInitialMode = () => {
  const stored = safeReadStorage(STORAGE_KEYS.THEME_MODE);
  if (stored === "light" || stored === "dark") return stored;
  return safePrefersDark() ? "dark" : "light";
};
var ThemeModeProvider = ({ children, overrides }) => {
  const [mode, setModeState] = react.useState(readInitialMode);
  const [brandColor, setBrandColor] = react.useState(readStoredBrandColor);
  react.useEffect(() => {
    const syncBrand = () => setBrandColor(readStoredBrandColor());
    window.addEventListener("storage", syncBrand);
    window.addEventListener("hotelos:brand-updated", syncBrand);
    return () => {
      window.removeEventListener("storage", syncBrand);
      window.removeEventListener("hotelos:brand-updated", syncBrand);
    };
  }, []);
  react.useEffect(() => initViewportKeyboardAdapter(), []);
  react.useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.setAttribute("data-theme", mode);
      if (mode === "dark") {
        document.documentElement.classList.add("mui-dark");
      } else {
        document.documentElement.classList.remove("mui-dark");
      }
    }
  }, [mode]);
  const setMode = react.useCallback((next) => {
    const validMode = next === "dark" ? "dark" : "light";
    setModeState(validMode);
    safeWriteStorage(STORAGE_KEYS.THEME_MODE, validMode);
  }, []);
  const toggleMode = react.useCallback(() => {
    setModeState((prev) => {
      const next = prev === "light" ? "dark" : "light";
      safeWriteStorage(STORAGE_KEYS.THEME_MODE, next);
      return next;
    });
  }, []);
  const value = react.useMemo(() => ({ mode, toggleMode, setMode }), [mode, toggleMode, setMode]);
  const theme = react.useMemo(() => {
    let baseOverrides;
    try {
      baseOverrides = typeof overrides === "function" ? overrides(mode) : overrides;
    } catch (err) {
      console.error("Failed to derive theme overrides; falling back to base theme.", err);
      baseOverrides = void 0;
    }
    const safeBrandColor = brandColor && HEX_COLOR_PATTERN.test(brandColor) ? brandColor : void 0;
    const mergedOverrides = safeBrandColor && !baseOverrides?.palette?.primary ? {
      ...baseOverrides,
      palette: {
        ...baseOverrides?.palette,
        primary: {
          main: safeBrandColor,
          dark: styles.darken(safeBrandColor, mode === "light" ? 0.18 : 0.28),
          light: styles.lighten(safeBrandColor, mode === "light" ? 0.28 : 0.18),
          contrastText: styles.getContrastRatio(safeBrandColor, "#FFFFFF") >= 4.5 ? "#FFFFFF" : "#0B0D12"
        }
      }
    } : baseOverrides;
    return createHotelOsTheme(mode, mergedOverrides);
  }, [mode, overrides, brandColor]);
  return /* @__PURE__ */ jsxRuntime.jsx(ThemeErrorBoundary, { children: /* @__PURE__ */ jsxRuntime.jsx(ThemeModeContext.Provider, { value, children: /* @__PURE__ */ jsxRuntime.jsx(styles.ThemeProvider, { theme, children: /* @__PURE__ */ jsxRuntime.jsx(ThemeErrorBoundary, { children }) }) }) });
};
var useThemeMode = () => {
  const ctx = react.useContext(ThemeModeContext);
  if (!ctx) {
    throw new Error("useThemeMode must be used within a ThemeModeProvider");
  }
  return ctx;
};

exports.BORDERS = BORDERS;
exports.BRAND = BRAND;
exports.FONT_FAMILY = FONT_FAMILY;
exports.GREY = GREY;
exports.MOTION = MOTION;
exports.OUTLINES = OUTLINES;
exports.RADII = RADII;
exports.SEMANTIC = SEMANTIC;
exports.SHADOWS = SHADOWS;
exports.SPACING_UNIT = SPACING_UNIT;
exports.ThemeErrorBoundary = ThemeErrorBoundary;
exports.ThemeModeProvider = ThemeModeProvider;
exports.computeViewportKeyboardState = computeViewportKeyboardState;
exports.createHotelOsTheme = createHotelOsTheme;
exports.initViewportKeyboardAdapter = initViewportKeyboardAdapter;
exports.isEditableElement = isEditableElement;
exports.useThemeMode = useThemeMode;
//# sourceMappingURL=index.cjs.map
//# sourceMappingURL=index.cjs.map