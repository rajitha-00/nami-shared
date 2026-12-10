import type { ExpensePaymentMethod, ExpenseSourceApp, FinancePeriod } from '../interfaces/IIncomeExpense';
export declare const EXPENSE_CATEGORIES: string[];
export declare const SOURCE_APP_OPTIONS: Array<{
    value: ExpenseSourceApp;
    label: string;
}>;
export declare const SOURCE_APP_CHIP_COLOR: Record<ExpenseSourceApp, 'primary' | 'secondary' | 'success' | 'warning' | 'info' | 'default'>;
export declare const PAYMENT_METHOD_OPTIONS: Array<{
    value: ExpensePaymentMethod;
    label: string;
}>;
export declare const PERIOD_OPTIONS: Array<{
    value: FinancePeriod;
    label: string;
}>;
