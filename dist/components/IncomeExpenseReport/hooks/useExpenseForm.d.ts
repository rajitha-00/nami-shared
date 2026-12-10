import type { ExpenseSourceApp, ICreateExpensePayload } from '../interfaces/IIncomeExpense';
export interface IUseExpenseFormReturn {
    open: boolean;
    submitting: boolean;
    formError: string | null;
    form: ICreateExpensePayload;
    openDialog: () => void;
    closeDialog: () => void;
    updateField: <K extends keyof ICreateExpensePayload>(field: K, value: ICreateExpensePayload[K]) => void;
    submit: () => Promise<void>;
}
export declare const useExpenseForm: (defaultSourceApp: ExpenseSourceApp, onAddExpense: (payload: ICreateExpensePayload) => Promise<void>) => IUseExpenseFormReturn;
