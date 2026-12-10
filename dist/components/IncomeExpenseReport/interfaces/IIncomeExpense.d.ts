export type ExpenseSourceApp = 'STAY' | 'EVENT' | 'DINE' | 'INVENTORY' | 'PEOPLE' | 'GENERAL';
export type ExpensePaymentMethod = 'CASH' | 'CARD' | 'BANK_TRANSFER' | 'OTHER';
export type FinancePeriod = '7d' | '30d' | '90d' | 'ytd' | 'custom';
export interface IIncomeBreakdown {
    events: number;
    stay: number;
    dine: number;
    totalIncome: number;
}
export interface IExpenseItem {
    id: string;
    organizationId: string;
    propertyId: string;
    sourceApp: ExpenseSourceApp;
    category: string;
    description: string;
    amount: number;
    date: string;
    paymentMethod: ExpensePaymentMethod;
    reference?: string;
    notes?: string;
    createdAt: string;
}
export interface IIncomeEntry {
    id: string;
    sourceApp: 'EVENT' | 'STAY' | 'DINE';
    reference: string;
    title: string;
    date: string;
    amount: number;
    paidAmount: number;
    balance: number;
}
export interface IExpenseByCategory {
    category: string;
    total: number;
}
export interface IIncomeExpenseReport {
    period: FinancePeriod | string;
    dateRange: {
        from: string;
        to: string;
    };
    income: IIncomeBreakdown;
    totalExpenses: number;
    netProfit: number;
    expensesByCategory: IExpenseByCategory[];
    expenses: IExpenseItem[];
    incomeEntries: IIncomeEntry[];
}
export interface ICreateExpensePayload {
    sourceApp: ExpenseSourceApp;
    category: string;
    description: string;
    amount: number;
    date: string;
    paymentMethod: ExpensePaymentMethod;
    reference?: string;
    notes?: string;
}
export interface IIncomeExpenseReportProps {
    data: IIncomeExpenseReport | null;
    loading?: boolean;
    error?: string | null;
    currency?: string;
    defaultSourceApp?: ExpenseSourceApp;
    period: FinancePeriod;
    onPeriodChange: (period: FinancePeriod) => void;
    onAddExpense: (payload: ICreateExpensePayload) => Promise<void>;
    onDeleteExpense?: (id: string) => Promise<void>;
    title?: string;
    subtitle?: string;
}
