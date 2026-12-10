export type ID = string;

export interface BaseEntity {
  id: ID;
  createdAt: string;
  updatedAt: string;
}

export const UserRole = {
  SUPER_ADMIN: 'SUPER_ADMIN',
  HOTEL_ADMIN: 'HOTEL_ADMIN',
  MANAGER: 'MANAGER',
  FRONT_DESK: 'FRONT_DESK',
  HOUSEKEEPING: 'HOUSEKEEPING',
  GUEST: 'GUEST',
} as const;
export type UserRole = (typeof UserRole)[keyof typeof UserRole];

export const Status = {
  ACTIVE: 'ACTIVE',
  INACTIVE: 'INACTIVE',
  PENDING: 'PENDING',
  SUSPENDED: 'SUSPENDED',
  EXPIRED: 'EXPIRED',
  CANCELLED: 'CANCELLED',
} as const;
export type Status = (typeof Status)[keyof typeof Status];

export const SubscriptionPlanTier = {
  FREE: 'FREE',
  STARTER: 'STARTER',
  PROFESSIONAL: 'PROFESSIONAL',
  ENTERPRISE: 'ENTERPRISE',
} as const;
export type SubscriptionPlanTier = (typeof SubscriptionPlanTier)[keyof typeof SubscriptionPlanTier];

export const BillingCycle = {
  MONTHLY: 'MONTHLY',
  YEARLY: 'YEARLY',
  ANNUAL: 'ANNUAL',
  PRO_2YEAR: 'PRO_2YEAR',
} as const;
export type BillingCycle = (typeof BillingCycle)[keyof typeof BillingCycle];

/** The signed-in platform user. */
export interface AuthUser extends BaseEntity {
  name: string;
  email: string;
  role: UserRole;
  avatarUrl?: string;
}

export interface Session {
  user: AuthUser;
  token: string;
  expiresAt: string;
}

/** A tenant hotel organization (a "client" of the platform). */
export interface Client extends BaseEntity {
  name: string;
  contactPerson: string;
  email: string;
  phone: string;
  country: string;
  city: string;
  roomsCount: number;
  status: Status;
  planTier: SubscriptionPlanTier;
  joinedAt: string;
  mrr: number;
  subscribedApps?: string[];
  billingCycle?: BillingCycle;
  hasFreeWebsite?: boolean;
  monthlyTotal?: number;
  billingTotal?: number;
}

export interface SubscriptionSummary {
  planTier: SubscriptionPlanTier;
  billingCycle: BillingCycle;
  amount: number;
  currency: string;
  status: Status;
  startedAt: string;
  renewsAt: string;
}

/** A license activating a platform app for a tenant. */
export interface License {
  id: string;
  tenantId: string;
  appId: string;
  planId?: string;
  licenseKey: string;
  activationCode?: string;
  status: 'ACTIVE' | 'INACTIVE' | 'EXPIRED' | 'SUSPENDED' | 'CANCELLED' | 'PENDING';
  billingCycle: 'MONTHLY' | 'YEARLY' | 'PRO_2YEAR';
  startedAt: string;
  expiresAt?: string;
  autoRenew: boolean;
  activatedAt?: string;
  deactivatedAt?: string;
  discountId?: string;
  discountAmount: number;
  discountPercentage: number;
  amount: number;
  currency: string;
  metadata?: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
}

/** A discount code usable on licenses/invoices. */
export interface Discount {
  id: string;
  code: string;
  type: 'PERCENTAGE' | 'FIXED';
  value: number;
  appliesTo: 'ALL' | 'APP' | 'PLAN';
  appId?: string;
  planId?: string;
  isActive: boolean;
  startsAt: string;
  expiresAt?: string;
  usageLimit?: number;
  usageCount: number;
  minAmount?: number;
  currency: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
}

/** Per-tenant, per-app API usage and cost for a billing period. */
export interface UsageRecord {
  id: string;
  tenantId: string;
  appId: string;
  appName?: string;
  appSlug?: string;
  periodStart: string;
  periodEnd: string;
  apiCalls: number;
  apiCost: number;
  currency: string;
  endpoints: Array<{ endpoint: string; method: string; calls: number; cost: number }>;
  recordedAt: string;
  createdAt: string;
  updatedAt: string;
}

/** Aggregated usage summary for a tenant. */
export interface UsageSummary {
  tenantId: string;
  tenantName: string;
  totalApiCalls: number;
  totalApiCost: number;
  currency: string;
  byApp: Array<{
    appId: string;
    appName: string;
    appSlug: string;
    apiCalls: number;
    apiCost: number;
  }>;
}

/** An invoice linked to a tenant/license/subscription. */
export interface Invoice {
  id: string;
  invoiceNo: string;
  tenantId: string;
  licenseId?: string;
  subscriptionId?: string;
  lineItems: Array<{
    description: string;
    appId?: string;
    appName?: string;
    quantity: number;
    unitPrice: number;
    discountPercentage: number;
    discountAmount: number;
    amount: number;
  }>;
  subtotal: number;
  discountTotal: number;
  taxAmount: number;
  total: number;
  currency: string;
  status: 'DRAFT' | 'ISSUED' | 'PAID' | 'PENDING' | 'FAILED' | 'REFUNDED' | 'VOIDED';
  issuedAt: string;
  dueDate?: string;
  paidAt?: string;
  paymentReference?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

/** Result of validating a discount code. */
export interface DiscountValidationResult {
  valid: boolean;
  discount?: Discount;
  discountAmount: number;
  discountedAmount: number;
  message?: string;
}

