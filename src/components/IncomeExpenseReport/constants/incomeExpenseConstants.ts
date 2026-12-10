import type { ExpensePaymentMethod, ExpenseSourceApp, FinancePeriod } from '../interfaces/IIncomeExpense';

export const EXPENSE_CATEGORIES: string[] = [
  'Utilities & Electricity',
  'Staff & Payroll',
  'Kitchen & Ingredients',
  'Inventory Purchase',
  'Decor & Event Supplies',
  'Maintenance & Damages',
  'Marketing & Commissions',
  'Transport & Fuel',
  'Other',
];

export const SOURCE_APP_OPTIONS: Array<{ value: ExpenseSourceApp; label: string }> = [
  { value: 'GENERAL', label: 'General Property' },
  { value: 'EVENT', label: 'Event OS (Weddings & Banquets)' },
  { value: 'STAY', label: 'Stay OS (Cabanas & Rooms)' },
  { value: 'DINE', label: 'Dine OS (Restaurant & Bar)' },
  { value: 'INVENTORY', label: 'Inventory OS (Stock & Suppliers)' },
  { value: 'PEOPLE', label: 'People HR (Staff & Payroll)' },
];

export const SOURCE_APP_CHIP_COLOR: Record<
  ExpenseSourceApp,
  'primary' | 'secondary' | 'success' | 'warning' | 'info' | 'default'
> = {
  EVENT: 'secondary',
  STAY: 'primary',
  DINE: 'warning',
  INVENTORY: 'info',
  PEOPLE: 'success',
  GENERAL: 'default',
};

export const PAYMENT_METHOD_OPTIONS: Array<{ value: ExpensePaymentMethod; label: string }> = [
  { value: 'CASH', label: 'Cash' },
  { value: 'CARD', label: 'Card' },
  { value: 'BANK_TRANSFER', label: 'Bank Transfer' },
  { value: 'OTHER', label: 'Other' },
];

export const PERIOD_OPTIONS: Array<{ value: FinancePeriod; label: string }> = [
  { value: '7d', label: 'Last 7 Days' },
  { value: '30d', label: 'Last 30 Days' },
  { value: '90d', label: 'Last 90 Days' },
  { value: 'ytd', label: 'Year to Date' },
];
