export { BORDERS, BRAND, FONT_FAMILY, GREY, MOTION, OUTLINES, RADII, SEMANTIC, SHADOWS, SPACING_UNIT, ThemeErrorBoundary, ThemeModeProvider, computeViewportKeyboardState, createHotelOsTheme, initViewportKeyboardAdapter, isEditableElement, useThemeMode } from './chunk-GV4JAPR3.js';
export { APP_TILE_VARIANTS, Accordion, AccordionDetails, AccordionSummary, AdaptiveThemeProvider, Alert, AlertTitle, AnimatedBed, AnimatedBrush, AnimatedCalendar, AnimatedCreditCard, AnimatedDashboard, AnimatedDoorOpen, AnimatedFolderOpen, AnimatedInbox, AnimatedLayers, AnimatedRadio, AnimatedSearch, AnimatedSettings, AnimatedShieldCheck, AnimatedSparkles, AnimatedTrendingUp, AnimatedUsers, AppDialog, AppDrawer, AppFolderMiniPreview, AppFolderModal, AppLauncher, AppSideNav, AppTile, AppTopBar, AuthFormHeader, AuthFormShell, AuthLayout, Avatar, AvatarGroup, BACKDROP_TRANSITION, Badge, Box, BrandLogo, Button, CONTAINER_VARIANTS, Card, CardActions, CardContent, CardHeader, CardMedia, Checkbox, Chip, CircularProgress, Container, ContextMenu, CursorGrid, DEFAULT_HOTELOS_APPS, DashboardLayout, DataTable, DateRangeButton, DescriptionList, Dialog, DialogActions, DialogContent, DialogTitle, Divider, Drawer, EmptyState, ErrorState, FOLDER_LAYOUT_SPRING, FormDialog, FormSelect, FormSwitch, FormTextField, Grid, IconButton, IncomeExpenseReportView, IsometricBarOverview, KanbanBoard, LanguageSwitcher, LinearProgress, LoadingOverlay, MenuCard, NamiosLoader, NamiosMarkSvg, OtpInput, PRODUCTION_APP_URLS, PageHeader, PageSkeleton, Paper, PasswordField, PropertyDigitalTwin, Radio, RadioGroup, Rating, SearchField, SectionCard, Select, SelectField, Skeleton, Slider, SplitPaneLayout, Stack, StatCard, StatusChip, StatusFilterChips, Switch, TIMELINE_DIMENSIONS, Tab, Tabs, TextField, ThemeProvider, ThreeOverviewCanvas, TimelineMatrix, Tooltip, Typography, UserAvatar, VERCEL_APP_URLS, WizardDialog, adjustLightness, buildColorRole, cn, createMuiCompatiblePalette, createTheme, forwardRef, generateId, getAvatarBgColor, getContrastRatio, getContrastText, getRelativeLuminance, hexToRgb, injectThemeTokens, isInteractive, isPwa, isReachableUrl, mapRange, navigateApp, resolveAppUrl, rgbToHex, useMediaQuery, useTheme, useWebGlSupport } from './chunk-LDVJGZVC.js';
export { AppleDialogTransition } from './chunk-WIZSQCHM.js';
export { ConfirmProvider, SnackbarProvider, useBoolean, useConfirm, useDebounce, useDebouncedCallback, useDialog, useIsMounted, useLocalStorage, usePagination, usePrevious, useSnackbar, useTableQuery, useToggle } from './chunk-CEFFQOCO.js';
export { ConfirmDialog, DateRangePreset, FamilyDialogTransition, useContextMenu, useDateRange, useLocaleFormat, useMediaBreakpoint } from './chunk-ETBGGCC7.js';
export { COMMON_NAMESPACE, commonKey, diffTranslationKeys, flattenTranslationKeys, initI18n } from './chunk-KOOIDNNV.js';
export { DialogSize, LoadState } from './chunk-3NCWFDVW.js';
export { MAX_IMAGE_BYTES, MAX_VIDEO_BYTES, buildQueryString, clamp, groupBy, sleep, sortBy, uniqueBy, validateImageFile, validateVideoFile } from './chunk-OKB5VXB2.js';
export { buildSsoUrl, extractSsoContext, formatBytes, initialsFromName, truncate } from './chunk-AV75H4HE.js';
export { assertNever, isDefined, omit, pick, safeJsonParse } from './chunk-FOGQ5DCD.js';
export { addDays, dateRangeDays, differenceInDays, isoDate, todayIso } from './chunk-3GW7KH25.js';
export { EMAIL_REGEX, PASSWORD_REGEX, PHONE_REGEX, SHARED_ROUTES, STATUS_COLORS } from './chunk-64O7BM2E.js';
export { DATE_FORMATS, DEBOUNCE_MS, DEFAULT_PAGE_SIZE, PAGE_SIZE_OPTIONS, SNACKBAR_AUTOHIDE_MS } from './chunk-PGMOSXPC.js';
export { DEFAULT_LOCALE, SUPPORTED_LOCALES } from './chunk-TSLK7DRZ.js';
export { STORAGE_KEYS } from './chunk-3XYH3GIR.js';
export { BillingCycle, Status, SubscriptionPlanTier, UserRole } from './chunk-FCXHC6BW.js';
import './chunk-UVKRO5ER.js';

// src/auth/permissions.ts
var APP_KEYS = {
  ACCOUNTS: "accounts-os",
  DINE: "dine-os",
  EVENT: "event-os",
  INVENTORY: "inventory-os",
  PEOPLE: "people-os",
  STAY: "stay-os",
  SUPER_ADMIN: "super-admin"
};
var PERMISSION_ACTIONS = {
  VIEW: "view",
  CREATE: "create",
  EDIT: "edit",
  DELETE: "delete",
  EXPORT: "export",
  APPROVE: "approve"
};
var PERMISSION_MODULES = {
  DASHBOARD: "dashboard",
  BOOKINGS: "bookings",
  GUESTS: "guests",
  ROOMS: "rooms",
  HOUSEKEEPING: "housekeeping",
  PAYMENTS: "payments",
  REPORTS: "reports",
  SETTINGS: "settings",
  USERS: "users",
  INVENTORY: "inventory",
  MENU: "menu",
  RESERVATIONS: "reservations",
  EVENTS: "events"
};
var permissionKey = (module, action) => `${module}.${action}`;

export { APP_KEYS, PERMISSION_ACTIONS, PERMISSION_MODULES, permissionKey };
//# sourceMappingURL=index.js.map
//# sourceMappingURL=index.js.map