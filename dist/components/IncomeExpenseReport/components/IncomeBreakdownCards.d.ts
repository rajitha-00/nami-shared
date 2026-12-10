import type { IIncomeExpenseReport } from '../interfaces/IIncomeExpense';
export interface IncomeBreakdownCardsProps {
    report: IIncomeExpenseReport;
    currency: string;
}
export declare const IncomeBreakdownCards: ({ report, currency }: IncomeBreakdownCardsProps) => import("react").JSX.Element;
