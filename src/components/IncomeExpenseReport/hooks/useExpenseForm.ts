import { useCallback, useState } from 'react';
import { EXPENSE_CATEGORIES } from '../constants/incomeExpenseConstants';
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

const createInitialForm = (defaultSourceApp: ExpenseSourceApp): ICreateExpensePayload => ({
  sourceApp: defaultSourceApp,
  category: EXPENSE_CATEGORIES[0] ?? 'Utilities & Electricity',
  description: '',
  amount: 0,
  date: new Date().toISOString().slice(0, 10),
  paymentMethod: 'CASH',
  reference: '',
  notes: '',
});

export const useExpenseForm = (
  defaultSourceApp: ExpenseSourceApp,
  onAddExpense: (payload: ICreateExpensePayload) => Promise<void>,
): IUseExpenseFormReturn => {
  const [open, setOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [form, setForm] = useState<ICreateExpensePayload>(() => createInitialForm(defaultSourceApp));

  const openDialog = useCallback(() => {
    setForm(createInitialForm(defaultSourceApp));
    setFormError(null);
    setOpen(true);
  }, [defaultSourceApp]);

  const closeDialog = useCallback(() => {
    if (!submitting) {
      setOpen(false);
    }
  }, [submitting]);

  const updateField = useCallback(
    <K extends keyof ICreateExpensePayload>(field: K, value: ICreateExpensePayload[K]) => {
      setForm((prev) => ({ ...prev, [field]: value }));
    },
    [],
  );

  const submit = useCallback(async () => {
    if (!form.description.trim()) {
      setFormError('Description is required.');
      return;
    }
    if (!Number.isFinite(form.amount) || form.amount <= 0) {
      setFormError('Amount must be greater than 0.');
      return;
    }

    setSubmitting(true);
    setFormError(null);
    try {
      await onAddExpense({
        ...form,
        description: form.description.trim(),
        amount: Number(form.amount),
      });
      setOpen(false);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Failed to save expense.');
    } finally {
      setSubmitting(false);
    }
  }, [form, onAddExpense]);

  return {
    open,
    submitting,
    formError,
    form,
    openDialog,
    closeDialog,
    updateField,
    submit,
  };
};
