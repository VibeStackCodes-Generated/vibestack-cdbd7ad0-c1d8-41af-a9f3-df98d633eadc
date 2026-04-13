import { useState, useCallback, useMemo } from 'react';
import {
  Transaction,
  loadTransactions,
  saveTransactions,
  getMonthlyData,
  getCategoryBreakdown,
} from '@/lib/finance-data';

export function useTransactions() {
  const [transactions, setTransactions] = useState<Transaction[]>(loadTransactions);

  const addTransaction = useCallback((transaction: Omit<Transaction, 'id'>) => {
    setTransactions((prev) => {
      const newTx: Transaction = {
        ...transaction,
        id: Date.now().toString() + Math.random().toString(36).slice(2),
      };
      const updated = [newTx, ...prev];
      saveTransactions(updated);
      return updated;
    });
  }, []);

  const deleteTransaction = useCallback((id: string) => {
    setTransactions((prev) => {
      const updated = prev.filter((t) => t.id !== id);
      saveTransactions(updated);
      return updated;
    });
  }, []);

  const totalIncome = useMemo(
    () => transactions.filter((t) => t.type === 'income').reduce((sum, t) => sum + t.amount, 0),
    [transactions]
  );

  const totalExpenses = useMemo(
    () => transactions.filter((t) => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0),
    [transactions]
  );

  const balance = totalIncome - totalExpenses;

  const monthlyData = useMemo(() => getMonthlyData(transactions), [transactions]);

  const expenseBreakdown = useMemo(
    () => getCategoryBreakdown(transactions, 'expense'),
    [transactions]
  );

  const incomeBreakdown = useMemo(
    () => getCategoryBreakdown(transactions, 'income'),
    [transactions]
  );

  const sortedTransactions = useMemo(
    () => [...transactions].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()),
    [transactions]
  );

  return {
    transactions: sortedTransactions,
    addTransaction,
    deleteTransaction,
    totalIncome,
    totalExpenses,
    balance,
    monthlyData,
    expenseBreakdown,
    incomeBreakdown,
  };
}
