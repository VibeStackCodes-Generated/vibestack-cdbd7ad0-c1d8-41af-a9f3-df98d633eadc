import { Card, CardContent } from '@/components/ui/card';
import { formatCurrency } from '@/lib/finance-data';
import { TrendingUp, TrendingDown, Wallet, PiggyBank } from 'lucide-react';
import { motion } from 'framer-motion';

interface SummaryCardsProps {
  totalIncome: number;
  totalExpenses: number;
  balance: number;
}

const cards = [
  {
    key: 'income',
    label: 'Total Income',
    icon: TrendingUp,
    getValue: (p: SummaryCardsProps) => p.totalIncome,
    colorClass: 'text-emerald-600',
    bgClass: 'bg-emerald-50',
    iconBg: 'bg-emerald-100',
  },
  {
    key: 'expenses',
    label: 'Total Expenses',
    icon: TrendingDown,
    getValue: (p: SummaryCardsProps) => p.totalExpenses,
    colorClass: 'text-red-500',
    bgClass: 'bg-red-50',
    iconBg: 'bg-red-100',
  },
  {
    key: 'balance',
    label: 'Net Balance',
    icon: Wallet,
    getValue: (p: SummaryCardsProps) => p.balance,
    colorClass: 'text-blue-600',
    bgClass: 'bg-blue-50',
    iconBg: 'bg-blue-100',
  },
  {
    key: 'savings',
    label: 'Savings Rate',
    icon: PiggyBank,
    getValue: (p: SummaryCardsProps) =>
      p.totalIncome > 0 ? ((p.totalIncome - p.totalExpenses) / p.totalIncome) * 100 : 0,
    colorClass: 'text-violet-600',
    bgClass: 'bg-violet-50',
    iconBg: 'bg-violet-100',
    isSavingsRate: true,
  },
];

export function SummaryCards(props: SummaryCardsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card, i) => {
        const Icon = card.icon;
        const value = card.getValue(props);
        return (
          <motion.div
            key={card.key}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1, duration: 0.4 }}
          >
            <Card className={`${card.bgClass} border-0 shadow-sm hover:shadow-md transition-shadow`}>
              <CardContent className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-medium text-muted-foreground">{card.label}</span>
                  <div className={`${card.iconBg} p-2 rounded-lg`}>
                    <Icon className={`h-4 w-4 ${card.colorClass}`} />
                  </div>
                </div>
                <p className={`text-2xl font-bold ${card.colorClass}`}>
                  {card.isSavingsRate
                    ? `${value.toFixed(1)}%`
                    : formatCurrency(value)}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        );
      })}
    </div>
  );
}
