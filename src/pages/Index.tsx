import { SummaryCards } from '@/components/SummaryCards';
import { MonthlyChart } from '@/components/MonthlyChart';
import { CategoryBreakdown } from '@/components/CategoryBreakdown';
import { TransactionList } from '@/components/TransactionList';
import { AddTransactionForm } from '@/components/AddTransactionForm';
import { useTransactions } from '@/hooks/useTransactions';
import { DollarSign } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Index() {
  const {
    transactions,
    addTransaction,
    deleteTransaction,
    totalIncome,
    totalExpenses,
    balance,
    monthlyData,
    expenseBreakdown,
  } = useTransactions();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <motion.div
              className="flex items-center gap-2.5"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <div className="bg-emerald-500 text-white p-2 rounded-xl">
                <DollarSign className="h-5 w-5" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground tracking-tight">CashFlow</h1>
                <p className="text-[11px] text-muted-foreground -mt-0.5 hidden sm:block">
                  Personal Finance Tracker
                </p>
              </div>
            </motion.div>
            <motion.p
              className="text-sm text-muted-foreground"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              {new Date().toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </motion.p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Summary Cards */}
        <SummaryCards
          totalIncome={totalIncome}
          totalExpenses={totalExpenses}
          balance={balance}
        />

        {/* Chart + Category Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <MonthlyChart data={monthlyData} />
          </div>
          <div>
            <CategoryBreakdown
              title="Expense Breakdown"
              data={expenseBreakdown}
              total={totalExpenses}
            />
          </div>
        </div>

        {/* Transaction List + Add Form */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <TransactionList
              transactions={transactions}
              onDelete={deleteTransaction}
            />
          </div>
          <div>
            <AddTransactionForm onAdd={addTransaction} />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-100 bg-white mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <p className="text-xs text-center text-muted-foreground">
            CashFlow &copy; {new Date().getFullYear()} &mdash; Your finances, simplified.
          </p>
        </div>
      </footer>
    </div>
  );
}
