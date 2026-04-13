export type TransactionCategory =
  | 'salary'
  | 'freelance'
  | 'investment'
  | 'food'
  | 'rent'
  | 'utilities'
  | 'entertainment'
  | 'transport'
  | 'shopping'
  | 'health'
  | 'education'
  | 'other';

export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  description: string;
  amount: number;
  type: TransactionType;
  category: TransactionCategory;
  date: string; // ISO date string
}

export const CATEGORY_CONFIG: Record<TransactionCategory, { label: string; type: TransactionType; color: string; icon: string }> = {
  salary: { label: 'Salary', type: 'income', color: 'hsl(160, 84%, 39%)', icon: '💰' },
  freelance: { label: 'Freelance', type: 'income', color: 'hsl(160, 60%, 50%)', icon: '💻' },
  investment: { label: 'Investment', type: 'income', color: 'hsl(200, 70%, 50%)', icon: '📈' },
  food: { label: 'Food & Dining', type: 'expense', color: 'hsl(25, 90%, 55%)', icon: '🍔' },
  rent: { label: 'Rent', type: 'expense', color: 'hsl(0, 72%, 58%)', icon: '🏠' },
  utilities: { label: 'Utilities', type: 'expense', color: 'hsl(45, 85%, 50%)', icon: '⚡' },
  entertainment: { label: 'Entertainment', type: 'expense', color: 'hsl(280, 60%, 55%)', icon: '🎬' },
  transport: { label: 'Transport', type: 'expense', color: 'hsl(220, 70%, 55%)', icon: '🚗' },
  shopping: { label: 'Shopping', type: 'expense', color: 'hsl(330, 70%, 55%)', icon: '🛍️' },
  health: { label: 'Health', type: 'expense', color: 'hsl(350, 65%, 50%)', icon: '🏥' },
  education: { label: 'Education', type: 'expense', color: 'hsl(190, 70%, 45%)', icon: '📚' },
  other: { label: 'Other', type: 'expense', color: 'hsl(220, 10%, 50%)', icon: '📋' },
};

export const INCOME_CATEGORIES: TransactionCategory[] = ['salary', 'freelance', 'investment'];
export const EXPENSE_CATEGORIES: TransactionCategory[] = ['food', 'rent', 'utilities', 'entertainment', 'transport', 'shopping', 'health', 'education', 'other'];

const SEED_TRANSACTIONS: Transaction[] = [
  { id: '1', description: 'Monthly Salary', amount: 5200, type: 'income', category: 'salary', date: '2026-04-01' },
  { id: '2', description: 'Freelance Web Project', amount: 1500, type: 'income', category: 'freelance', date: '2026-04-05' },
  { id: '3', description: 'Apartment Rent', amount: 1400, type: 'expense', category: 'rent', date: '2026-04-01' },
  { id: '4', description: 'Grocery Store', amount: 87.50, type: 'expense', category: 'food', date: '2026-04-02' },
  { id: '5', description: 'Electric Bill', amount: 125, type: 'expense', category: 'utilities', date: '2026-04-03' },
  { id: '6', description: 'Netflix & Spotify', amount: 28.99, type: 'expense', category: 'entertainment', date: '2026-04-04' },
  { id: '7', description: 'Gas Station', amount: 52, type: 'expense', category: 'transport', date: '2026-04-06' },
  { id: '8', description: 'New Running Shoes', amount: 129.99, type: 'expense', category: 'shopping', date: '2026-04-07' },
  { id: '9', description: 'Dinner at Olive Garden', amount: 64.50, type: 'expense', category: 'food', date: '2026-04-08' },
  { id: '10', description: 'Gym Membership', amount: 45, type: 'expense', category: 'health', date: '2026-04-09' },
  { id: '11', description: 'Online Course - React', amount: 29.99, type: 'expense', category: 'education', date: '2026-04-10' },
  { id: '12', description: 'Uber Rides', amount: 38, type: 'expense', category: 'transport', date: '2026-04-11' },
  { id: '13', description: 'Dividend Payment', amount: 320, type: 'income', category: 'investment', date: '2026-04-12' },
  { id: '14', description: 'Coffee & Snacks', amount: 22.40, type: 'expense', category: 'food', date: '2026-04-12' },
  { id: '15', description: 'Movie Tickets', amount: 32, type: 'expense', category: 'entertainment', date: '2026-04-13' },
  // March data
  { id: '16', description: 'Monthly Salary', amount: 5200, type: 'income', category: 'salary', date: '2026-03-01' },
  { id: '17', description: 'Apartment Rent', amount: 1400, type: 'expense', category: 'rent', date: '2026-03-01' },
  { id: '18', description: 'Groceries', amount: 340, type: 'expense', category: 'food', date: '2026-03-05' },
  { id: '19', description: 'Internet Bill', amount: 79, type: 'expense', category: 'utilities', date: '2026-03-07' },
  { id: '20', description: 'Freelance Logo Design', amount: 800, type: 'income', category: 'freelance', date: '2026-03-10' },
  { id: '21', description: 'Concert Tickets', amount: 150, type: 'expense', category: 'entertainment', date: '2026-03-15' },
  { id: '22', description: 'Car Insurance', amount: 180, type: 'expense', category: 'transport', date: '2026-03-20' },
  // February data
  { id: '23', description: 'Monthly Salary', amount: 5200, type: 'income', category: 'salary', date: '2026-02-01' },
  { id: '24', description: 'Apartment Rent', amount: 1400, type: 'expense', category: 'rent', date: '2026-02-01' },
  { id: '25', description: 'Groceries', amount: 290, type: 'expense', category: 'food', date: '2026-02-08' },
  { id: '26', description: 'Heating Bill', amount: 210, type: 'expense', category: 'utilities', date: '2026-02-10' },
  { id: '27', description: 'Valentine Dinner', amount: 120, type: 'expense', category: 'food', date: '2026-02-14' },
  { id: '28', description: 'Freelance Consulting', amount: 1200, type: 'income', category: 'freelance', date: '2026-02-18' },
  // January data
  { id: '29', description: 'Monthly Salary', amount: 5200, type: 'income', category: 'salary', date: '2026-01-01' },
  { id: '30', description: 'Apartment Rent', amount: 1400, type: 'expense', category: 'rent', date: '2026-01-01' },
  { id: '31', description: 'New Year Shopping', amount: 450, type: 'expense', category: 'shopping', date: '2026-01-03' },
  { id: '32', description: 'Groceries', amount: 310, type: 'expense', category: 'food', date: '2026-01-10' },
  { id: '33', description: 'Electric Bill', amount: 140, type: 'expense', category: 'utilities', date: '2026-01-15' },
  { id: '34', description: 'Freelance App Dev', amount: 2000, type: 'income', category: 'freelance', date: '2026-01-20' },
];

const STORAGE_KEY = 'cashflow-transactions';

export function loadTransactions(): Transaction[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (e) {
    console.error('Failed to load transactions', e);
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_TRANSACTIONS));
  return SEED_TRANSACTIONS;
}

export function saveTransactions(transactions: Transaction[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(amount);
}

export function getMonthlyData(transactions: Transaction[]) {
  const months: Record<string, { month: string; income: number; expenses: number }> = {};

  transactions.forEach((t) => {
    const date = new Date(t.date);
    const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
    const label = date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });

    if (!months[key]) {
      months[key] = { month: label, income: 0, expenses: 0 };
    }

    if (t.type === 'income') {
      months[key].income += t.amount;
    } else {
      months[key].expenses += t.amount;
    }
  });

  return Object.entries(months)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, v]) => v);
}

export function getCategoryBreakdown(transactions: Transaction[], type: TransactionType) {
  const breakdown: Record<string, number> = {};

  transactions
    .filter((t) => t.type === type)
    .forEach((t) => {
      breakdown[t.category] = (breakdown[t.category] || 0) + t.amount;
    });

  return Object.entries(breakdown)
    .map(([category, amount]) => ({
      category,
      label: CATEGORY_CONFIG[category as TransactionCategory]?.label || category,
      amount,
      color: CATEGORY_CONFIG[category as TransactionCategory]?.color || '#888',
      icon: CATEGORY_CONFIG[category as TransactionCategory]?.icon || '📋',
    }))
    .sort((a, b) => b.amount - a.amount);
}
