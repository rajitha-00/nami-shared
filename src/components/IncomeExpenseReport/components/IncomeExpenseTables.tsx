import { useState } from 'react';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import IconButton from '@mui/material/IconButton';
import Paper from '@mui/material/Paper';
import Tab from '@mui/material/Tab';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Tabs from '@mui/material/Tabs';
import Typography from '@mui/material/Typography';
import { SOURCE_APP_CHIP_COLOR } from '../constants/incomeExpenseConstants';
import { formatMoney } from '../functions/formatCurrency';
import type { IIncomeExpenseReport } from '../interfaces/IIncomeExpense';

export interface IncomeExpenseTablesProps {
  report: IIncomeExpenseReport;
  currency: string;
  onDeleteExpense?: (id: string) => Promise<void>;
}

export const IncomeExpenseTables = ({
  report,
  currency,
  onDeleteExpense,
}: IncomeExpenseTablesProps) => {
  const [tab, setTab] = useState<'income' | 'expenses'>('income');

  return (
    <Paper sx={{ borderRadius: 3, border: '1px solid', borderColor: 'divider', overflow: 'hidden' }}>
      <Box sx={{ borderBottom: '1px solid', borderColor: 'divider', px: 2 }}>
        <Tabs value={tab} onChange={(_, val: 'income' | 'expenses') => setTab(val)}>
          <Tab label={`Auto-Synced Income (${report.incomeEntries.length})`} value="income" />
          <Tab label={`Recorded Expenses (${report.expenses.length})`} value="expenses" />
        </Tabs>
      </Box>

      {tab === 'income' ? (
        <TableContainer sx={{ overflowX: 'auto' }}>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell sx={{ fontWeight: 700 }}>App</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Reference</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Details</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Date</TableCell>
                <TableCell align="right" sx={{ fontWeight: 700 }}>
                  Total
                </TableCell>
                <TableCell align="right" sx={{ fontWeight: 700 }}>
                  Paid
                </TableCell>
                <TableCell align="right" sx={{ fontWeight: 700 }}>
                  Balance
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {report.incomeEntries.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} align="center" sx={{ py: 4 }}>
                    <Typography variant="body2" color="text.secondary">
                      No income entries recorded for this period.
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : (
                report.incomeEntries.map((row) => (
                  <TableRow key={row.id} hover>
                    <TableCell>
                      <Chip
                        size="small"
                        label={row.sourceApp}
                        color={SOURCE_APP_CHIP_COLOR[row.sourceApp]}
                        sx={{ fontWeight: 600 }}
                      />
                    </TableCell>
                    <TableCell>{row.reference}</TableCell>
                    <TableCell>{row.title}</TableCell>
                    <TableCell>{row.date ? row.date.slice(0, 10) : '-'}</TableCell>
                    <TableCell align="right" sx={{ fontWeight: 600 }}>
                      {formatMoney(row.amount, currency)}
                    </TableCell>
                    <TableCell align="right" sx={{ color: 'success.main', fontWeight: 600 }}>
                      {formatMoney(row.paidAmount, currency)}
                    </TableCell>
                    <TableCell align="right" sx={{ color: row.balance > 0 ? 'warning.main' : 'text.secondary' }}>
                      {formatMoney(row.balance, currency)}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
      ) : (
        <TableContainer sx={{ overflowX: 'auto' }}>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell sx={{ fontWeight: 700 }}>Department</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Category</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Description</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Date</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Method</TableCell>
                <TableCell align="right" sx={{ fontWeight: 700 }}>
                  Amount
                </TableCell>
                {onDeleteExpense && <TableCell align="right" sx={{ fontWeight: 700 }}>Action</TableCell>}
              </TableRow>
            </TableHead>
            <TableBody>
              {report.expenses.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={onDeleteExpense ? 7 : 6} align="center" sx={{ py: 4 }}>
                    <Typography variant="body2" color="text.secondary">
                      No expenses recorded for this period.
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : (
                report.expenses.map((exp) => (
                  <TableRow key={exp.id} hover>
                    <TableCell>
                      <Chip
                        size="small"
                        label={exp.sourceApp}
                        color={SOURCE_APP_CHIP_COLOR[exp.sourceApp]}
                        sx={{ fontWeight: 600 }}
                      />
                    </TableCell>
                    <TableCell>{exp.category}</TableCell>
                    <TableCell>{exp.description}</TableCell>
                    <TableCell>{exp.date ? exp.date.slice(0, 10) : '-'}</TableCell>
                    <TableCell>{exp.paymentMethod}</TableCell>
                    <TableCell align="right" sx={{ color: 'error.main', fontWeight: 700 }}>
                      {formatMoney(exp.amount, currency)}
                    </TableCell>
                    {onDeleteExpense && (
                      <TableCell align="right">
                        <IconButton
                          size="small"
                          color="error"
                          onClick={() => void onDeleteExpense(exp.id)}
                          aria-label="Delete expense"
                        >
                          <DeleteOutlineIcon fontSize="small" />
                        </IconButton>
                      </TableCell>
                    )}
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Paper>
  );
};
