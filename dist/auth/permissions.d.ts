/** Canonical permission names shared by every NamiOS frontend. */
export declare const APP_KEYS: {
    readonly ACCOUNTS: "accounts-os";
    readonly DINE: "dine-os";
    readonly EVENT: "event-os";
    readonly INVENTORY: "inventory-os";
    readonly PEOPLE: "people-os";
    readonly STAY: "stay-os";
    readonly SUPER_ADMIN: "super-admin";
};
export type AppKey = (typeof APP_KEYS)[keyof typeof APP_KEYS];
export declare const PERMISSION_ACTIONS: {
    readonly VIEW: "view";
    readonly CREATE: "create";
    readonly EDIT: "edit";
    readonly DELETE: "delete";
    readonly EXPORT: "export";
    readonly APPROVE: "approve";
};
export type PermissionAction = (typeof PERMISSION_ACTIONS)[keyof typeof PERMISSION_ACTIONS];
export declare const PERMISSION_MODULES: {
    readonly DASHBOARD: "dashboard";
    readonly BOOKINGS: "bookings";
    readonly GUESTS: "guests";
    readonly ROOMS: "rooms";
    readonly HOUSEKEEPING: "housekeeping";
    readonly PAYMENTS: "payments";
    readonly REPORTS: "reports";
    readonly SETTINGS: "settings";
    readonly USERS: "users";
    readonly INVENTORY: "inventory";
    readonly MENU: "menu";
    readonly RESERVATIONS: "reservations";
    readonly EVENTS: "events";
};
export type PermissionModule = (typeof PERMISSION_MODULES)[keyof typeof PERMISSION_MODULES];
export type PermissionKey = `${PermissionModule}.${PermissionAction}`;
export declare const permissionKey: (module: PermissionModule, action: PermissionAction) => PermissionKey;
