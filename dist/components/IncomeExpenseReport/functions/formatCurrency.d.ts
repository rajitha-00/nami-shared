import type { IIncomeExpenseReport } from '../interfaces/IIncomeExpense';
export declare const formatMoney: (amount: number, currency?: string) => string;
export declare const exportIncomeExpenseCsv: (report: IIncomeExpenseReport, currency?: string) => void;
