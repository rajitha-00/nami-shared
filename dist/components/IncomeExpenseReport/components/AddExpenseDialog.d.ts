import type { ICreateExpensePayload } from '../interfaces/IIncomeExpense';
export interface AddExpenseDialogProps {
    open: boolean;
    submitting: boolean;
    formError: string | null;
    form: ICreateExpensePayload;
    currency: string;
    onClose: () => void;
    onChange: <K extends keyof ICreateExpensePayload>(field: K, value: ICreateExpensePayload[K]) => void;
    onSubmit: () => Promise<void>;
}
export declare const AddExpenseDialog: ({ open, submitting, formError, form, currency, onClose, onChange, onSubmit, }: AddExpenseDialogProps) => import("react").JSX.Element;
