import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { formatMoney } from '../functions/formatCurrency';
import type { IIncomeExpenseReport } from '../interfaces/IIncomeExpense';

export interface IncomeBreakdownCardsProps {
  report: IIncomeExpenseReport;
  currency: string;
}

export const IncomeBreakdownCards = ({ report, currency }: IncomeBreakdownCardsProps) => {
  const isProfit = report.netProfit >= 0;

  return (
    <Grid container spacing={2}>
      <Grid item xs={12} md={4}>
        <Card sx={{ borderRadius: 3, border: '1px solid', borderColor: 'divider', height: '100%' }}>
          <CardContent>
            <Typography variant="overline" color="text.secondary" sx={{ fontWeight: 700 }}>
              Total Income (Adayam)
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: 800, color: 'success.main', mt: 0.5 }}>
              {formatMoney(report.income.totalIncome, currency)}
            </Typography>
            <Stack spacing={0.5} sx={{ mt: 1.5 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="caption" color="text.secondary">
                  Events & Weddings
                </Typography>
                <Typography variant="caption" sx={{ fontWeight: 700 }}>
                  {formatMoney(report.income.events, currency)}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="caption" color="text.secondary">
                  Cabanas & Rooms (Stay)
                </Typography>
                <Typography variant="caption" sx={{ fontWeight: 700 }}>
                  {formatMoney(report.income.stay, currency)}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="caption" color="text.secondary">
                  Restaurant & Bar (Dine)
                </Typography>
                <Typography variant="caption" sx={{ fontWeight: 700 }}>
                  {formatMoney(report.income.dine, currency)}
                </Typography>
              </Box>
            </Stack>
          </CardContent>
        </Card>
      </Grid>

      <Grid item xs={12} md={4}>
        <Card sx={{ borderRadius: 3, border: '1px solid', borderColor: 'divider', height: '100%' }}>
          <CardContent>
            <Typography variant="overline" color="text.secondary" sx={{ fontWeight: 700 }}>
              Total Expenses (Viyadam)
            </Typography>
            <Typography variant="h5" sx={{ fontWeight: 800, color: 'error.main', mt: 0.5 }}>
              {formatMoney(report.totalExpenses, currency)}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1.5 }}>
              {report.expenses.length} recorded expense{report.expenses.length === 1 ? '' : 's'} in
              selected period
            </Typography>
          </CardContent>
        </Card>
      </Grid>

      <Grid item xs={12} md={4}>
        <Card sx={{ borderRadius: 3, border: '1px solid', borderColor: 'divider', height: '100%' }}>
          <CardContent>
            <Typography variant="overline" color="text.secondary" sx={{ fontWeight: 700 }}>
              Net Profit / Balance
            </Typography>
            <Typography
              variant="h5"
              sx={{ fontWeight: 800, color: isProfit ? 'primary.main' : 'error.main', mt: 0.5 }}
            >
              {formatMoney(report.netProfit, currency)}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1.5 }}>
              Auto-synced from Weddings, Cabanas, Rooms & Dine minus recorded expenses
            </Typography>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
};
