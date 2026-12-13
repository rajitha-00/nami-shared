/** Canonical permission names shared by every NamiOS frontend. */
export const APP_KEYS = {
  ACCOUNTS: 'accounts-os',
  DINE: 'dine-os',
  EVENT: 'event-os',
  INVENTORY: 'inventory-os',
  PEOPLE: 'people-os',
  STAY: 'stay-os',
  SUPER_ADMIN: 'super-admin',
} as const;

export type AppKey = (typeof APP_KEYS)[keyof typeof APP_KEYS];

export const PERMISSION_ACTIONS = {
  VIEW: 'view',
  CREATE: 'create',
  EDIT: 'edit',
  DELETE: 'delete',
  EXPORT: 'export',
  APPROVE: 'approve',
} as const;

export type PermissionAction = (typeof PERMISSION_ACTIONS)[keyof typeof PERMISSION_ACTIONS];

export const PERMISSION_MODULES = {
  DASHBOARD: 'dashboard',
  BOOKINGS: 'bookings',
  GUESTS: 'guests',
  ROOMS: 'rooms',
  HOUSEKEEPING: 'housekeeping',
  PAYMENTS: 'payments',
  REPORTS: 'reports',
  SETTINGS: 'settings',
  USERS: 'users',
  INVENTORY: 'inventory',
  MENU: 'menu',
  RESERVATIONS: 'reservations',
  EVENTS: 'events',
} as const;

export type PermissionModule = (typeof PERMISSION_MODULES)[keyof typeof PERMISSION_MODULES];

export type PermissionKey = `${PermissionModule}.${PermissionAction}`;

export const permissionKey = (module: PermissionModule, action: PermissionAction): PermissionKey =>
  `${module}.${action}`;
