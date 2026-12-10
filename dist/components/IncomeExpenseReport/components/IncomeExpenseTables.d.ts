import type { IIncomeExpenseReport } from '../interfaces/IIncomeExpense';
export interface IncomeExpenseTablesProps {
    report: IIncomeExpenseReport;
    currency: string;
    onDeleteExpense?: (id: string) => Promise<void>;
}
export declare const IncomeExpenseTables: ({ report, currency, onDeleteExpense, }: IncomeExpenseTablesProps) => import("react").JSX.Element;
