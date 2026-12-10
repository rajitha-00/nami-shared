import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import Grid from '@mui/material/Grid';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import {
  EXPENSE_CATEGORIES,
  PAYMENT_METHOD_OPTIONS,
  SOURCE_APP_OPTIONS,
} from '../constants/incomeExpenseConstants';
import type {
  ExpensePaymentMethod,
  ExpenseSourceApp,
  ICreateExpensePayload,
} from '../interfaces/IIncomeExpense';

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

export const AddExpenseDialog = ({
  open,
  submitting,
  formError,
  form,
  currency,
  onClose,
  onChange,
  onSubmit,
}: AddExpenseDialogProps) => (
  <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
    <DialogTitle sx={{ fontWeight: 700 }}>Record Expense (Viyadam)</DialogTitle>
    <DialogContent dividers>
      <Stack spacing={2} sx={{ mt: 0.5 }}>
        {formError && <Alert severity="error">{formError}</Alert>}
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <TextField
              select
              label="Department / App"
              fullWidth
              size="small"
              value={form.sourceApp}
              onChange={(e) => onChange('sourceApp', e.target.value as ExpenseSourceApp)}
            >
              {SOURCE_APP_OPTIONS.map((opt) => (
                <MenuItem key={opt.value} value={opt.value}>
                  {opt.label}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              select
              label="Expense Category"
              fullWidth
              size="small"
              value={form.category}
              onChange={(e) => onChange('category', e.target.value)}
            >
              {EXPENSE_CATEGORIES.map((cat) => (
                <MenuItem key={cat} value={cat}>
                  {cat}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
          <Grid item xs={12}>
            <TextField
              label="Description *"
              fullWidth
              size="small"
              value={form.description}
              onChange={(e) => onChange('description', e.target.value)}
              placeholder="e.g. Generator fuel, Catering ingredients, Staff overtime"
            />
          </Grid>
          <Grid item xs={12} sm={4}>
            <TextField
              label={`Amount (${currency}) *`}
              type="number"
              fullWidth
              size="small"
              value={form.amount || ''}
              onChange={(e) => onChange('amount', parseFloat(e.target.value) || 0)}
            />
          </Grid>
          <Grid item xs={12} sm={4}>
            <TextField
              label="Date *"
              type="date"
              fullWidth
              size="small"
              InputLabelProps={{ shrink: true }}
              value={form.date}
              onChange={(e) => onChange('date', e.target.value)}
            />
          </Grid>
          <Grid item xs={12} sm={4}>
            <TextField
              select
              label="Payment Method"
              fullWidth
              size="small"
              value={form.paymentMethod}
              onChange={(e) => onChange('paymentMethod', e.target.value as ExpensePaymentMethod)}
            >
              {PAYMENT_METHOD_OPTIONS.map((opt) => (
                <MenuItem key={opt.value} value={opt.value}>
                  {opt.label}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              label="Receipt / Reference #"
              fullWidth
              size="small"
              value={form.reference || ''}
              onChange={(e) => onChange('reference', e.target.value)}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              label="Notes"
              fullWidth
              size="small"
              value={form.notes || ''}
              onChange={(e) => onChange('notes', e.target.value)}
            />
          </Grid>
        </Grid>
      </Stack>
    </DialogContent>
    <DialogActions sx={{ px: 3, py: 2 }}>
      <Button onClick={onClose} disabled={submitting} color="inherit">
        Cancel
      </Button>
      <Button onClick={() => void onSubmit()} variant="contained" disabled={submitting}>
        {submitting ? 'Saving...' : 'Save Expense'}
      </Button>
    </DialogActions>
  </Dialog>
);
