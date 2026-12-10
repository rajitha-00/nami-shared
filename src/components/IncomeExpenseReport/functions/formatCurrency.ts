import type { IIncomeExpenseReport } from '../interfaces/IIncomeExpense';

export const formatMoney = (amount: number, currency = 'LKR'): string => {
  const safeAmount = Number.isFinite(amount) ? amount : 0;
  return `${currency} ${safeAmount.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
};

export const exportIncomeExpenseCsv = (report: IIncomeExpenseReport, currency = 'LKR'): void => {
  const lines: string[] = [
    ['Type', 'Source App', 'Reference / Category', 'Title / Description', 'Date', `Amount (${currency})`].join(','),
  ];

  for (const entry of report.incomeEntries) {
    lines.push(
      [
        'INCOME',
        entry.sourceApp,
        `"${(entry.reference || '').replace(/"/g, '""')}"`,
        `"${(entry.title || '').replace(/"/g, '""')}"`,
        entry.date ? entry.date.slice(0, 10) : '',
        entry.amount.toFixed(2),
      ].join(','),
    );
  }

  for (const exp of report.expenses) {
    lines.push(
      [
        'EXPENSE',
        exp.sourceApp,
        `"${(exp.category || '').replace(/"/g, '""')}"`,
        `"${(exp.description || '').replace(/"/g, '""')}"`,
        exp.date ? exp.date.slice(0, 10) : '',
        (-Math.abs(exp.amount)).toFixed(2),
      ].join(','),
    );
  }

  const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `adavam-viyadam-${report.period}-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
