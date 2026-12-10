import AddIcon from '@mui/icons-material/Add';
import DownloadIcon from '@mui/icons-material/Download';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { AddExpenseDialog } from './components/AddExpenseDialog';
import { IncomeBreakdownCards } from './components/IncomeBreakdownCards';
import { IncomeExpenseTables } from './components/IncomeExpenseTables';
import { PERIOD_OPTIONS } from './constants/incomeExpenseConstants';
import { exportIncomeExpenseCsv } from './functions/formatCurrency';
import { useExpenseForm } from './hooks/useExpenseForm';
import type { FinancePeriod, IIncomeExpenseReportProps } from './interfaces/IIncomeExpense';

export const IncomeExpenseReportView = ({
  data,
  loading = false,
  error = null,
  currency = 'LKR',
  defaultSourceApp = 'GENERAL',
  period,
  onPeriodChange,
  onAddExpense,
  onDeleteExpense,
  title = 'Income & Expense Report (Adayam Viyadam)',
  subtitle = 'Auto-synced revenue from Events, Cabanas, Rooms & Dine alongside recorded property expenses.',
}: IIncomeExpenseReportProps) => {
  const expenseForm = useExpenseForm(defaultSourceApp, onAddExpense);

  return (
    <Stack spacing={3}>
      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 2,
        }}
      >
        <Box>
          <Typography variant="h5" sx={{ fontWeight: 800 }}>
            {title}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {subtitle}
          </Typography>
        </Box>

        <Stack direction="row" spacing={1.5} alignItems="center">
          <TextField
            select
            size="small"
            value={period}
            onChange={(e) => onPeriodChange(e.target.value as FinancePeriod)}
            sx={{ minWidth: 160 }}
          >
            {PERIOD_OPTIONS.map((opt) => (
              <MenuItem key={opt.value} value={opt.value}>
                {opt.label}
              </MenuItem>
            ))}
          </TextField>

          {data && (
            <Button
              variant="outlined"
              startIcon={<DownloadIcon />}
              onClick={() => exportIncomeExpenseCsv(data, currency)}
            >
              Export CSV
            </Button>
          )}

          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={expenseForm.openDialog}
          >
            Add Expense
          </Button>
        </Stack>
      </Box>

      {error && <Alert severity="error">{error}</Alert>}

      {loading && !data ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
          <CircularProgress />
        </Box>
      ) : data ? (
        <>
          <IncomeBreakdownCards report={data} currency={currency} />
          <IncomeExpenseTables
            report={data}
            currency={currency}
            onDeleteExpense={onDeleteExpense}
          />
        </>
      ) : null}

      <AddExpenseDialog
        open={expenseForm.open}
        submitting={expenseForm.submitting}
        formError={expenseForm.formError}
        form={expenseForm.form}
        currency={currency}
        onClose={expenseForm.closeDialog}
        onChange={expenseForm.updateField}
        onSubmit={expenseForm.submit}
      />
    </Stack>
  );
};
