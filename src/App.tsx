import { useState, useEffect, useMemo } from 'react';
import { ThemeProvider } from './components/ThemeProvider';
import { AuthProvider, useAuth } from './components/AuthProvider';
import { LoginPage } from './components/LoginPage';
import { Header } from './components/Header';
import { BalanceCard } from './components/BalanceCard';
import { TransactionList } from './components/TransactionList';
import { AddTransactionSheet } from './components/AddTransactionSheet';
import { StatsCards } from './components/StatsCards';
import { PeriodFilter, PeriodType } from './components/PeriodFilter';
import { Plus } from 'lucide-react';
import { Button } from './components/ui/button';

export interface Transaction {
  id: string;
  type: 'income' | 'expense';
  amount: number;
  category: string;
  description: string;
  date: string;
  timestamp: number;
}

export const EXPENSE_CATEGORIES = [
  { id: 'food', name: 'Food & Drinks', icon: 'UtensilsCrossed' },
  { id: 'transport', name: 'Transport', icon: 'Car' },
  { id: 'shopping', name: 'Shopping', icon: 'ShoppingBag' },
  { id: 'entertainment', name: 'Entertainment', icon: 'Tv' },
  { id: 'bills', name: 'Bills', icon: 'Receipt' },
  { id: 'health', name: 'Health', icon: 'Heart' },
  { id: 'other', name: 'Other', icon: 'MoreHorizontal' },
];

export const INCOME_CATEGORIES = [
  { id: 'salary', name: 'Salary', icon: 'Briefcase' },
  { id: 'freelance', name: 'Freelance', icon: 'Laptop' },
  { id: 'investment', name: 'Investment', icon: 'TrendingUp' },
  { id: 'gift', name: 'Gift', icon: 'Gift' },
  { id: 'other', name: 'Other', icon: 'MoreHorizontal' },
];

function AppContent() {
  const { user } = useAuth();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isAddSheetOpen, setIsAddSheetOpen] = useState(false);
  const [transactionType, setTransactionType] = useState<'expense' | 'income'>('expense');
  const [periodType, setPeriodType] = useState<PeriodType>('month');
  const [currentDate, setCurrentDate] = useState(new Date());

  // Load transactions from localStorage on mount or when user changes
  useEffect(() => {
    if (!user) {
      setTransactions([]);
      return;
    }

    const storageKey = `expense-tracker-transactions-${user.username}`;
    const stored = localStorage.getItem(storageKey);
    if (stored) {
      try {
        setTransactions(JSON.parse(stored));
      } catch (e) {
        console.error('Failed to load transactions:', e);
      }
    } else {
      setTransactions([]);
    }
  }, [user]);

  // Save transactions to localStorage whenever they change
  useEffect(() => {
    if (!user) return;
    
    const storageKey = `expense-tracker-transactions-${user.username}`;
    localStorage.setItem(storageKey, JSON.stringify(transactions));
  }, [transactions, user]);

  // Filter transactions based on selected period
  const filteredTransactions = useMemo(() => {
    return transactions.filter(t => {
      const transactionDate = new Date(t.date);
      
      switch (periodType) {
        case 'day':
          return (
            transactionDate.getDate() === currentDate.getDate() &&
            transactionDate.getMonth() === currentDate.getMonth() &&
            transactionDate.getFullYear() === currentDate.getFullYear()
          );
        case 'month':
          return (
            transactionDate.getMonth() === currentDate.getMonth() &&
            transactionDate.getFullYear() === currentDate.getFullYear()
          );
        case 'year':
          return transactionDate.getFullYear() === currentDate.getFullYear();
        default:
          return true;
      }
    });
  }, [transactions, periodType, currentDate]);

  const balance = filteredTransactions.reduce((acc, t) => {
    return t.type === 'income' ? acc + t.amount : acc - t.amount;
  }, 0);

  const totalIncome = filteredTransactions
    .filter(t => t.type === 'income')
    .reduce((acc, t) => acc + t.amount, 0);

  const totalExpenses = filteredTransactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => acc + t.amount, 0);

  // Show login page if not authenticated
  if (!user) {
    return <LoginPage />;
  }

  const addTransaction = (transaction: Omit<Transaction, 'id' | 'timestamp'>) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: crypto.randomUUID(),
      timestamp: Date.now(),
    };
    setTransactions([newTransaction, ...transactions]);
  };

  const deleteTransaction = (id: string) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  const handleIncomeClick = () => {
    setTransactionType('income');
    setIsAddSheetOpen(true);
  };

  const handleExpenseClick = () => {
    setTransactionType('expense');
    setIsAddSheetOpen(true);
  };

  const handlePreviousPeriod = () => {
    const newDate = new Date(currentDate);
    switch (periodType) {
      case 'day':
        newDate.setDate(newDate.getDate() - 1);
        break;
      case 'month':
        newDate.setMonth(newDate.getMonth() - 1);
        break;
      case 'year':
        newDate.setFullYear(newDate.getFullYear() - 1);
        break;
    }
    setCurrentDate(newDate);
  };

  const handleNextPeriod = () => {
    const newDate = new Date(currentDate);
    switch (periodType) {
      case 'day':
        newDate.setDate(newDate.getDate() + 1);
        break;
      case 'month':
        newDate.setMonth(newDate.getMonth() + 1);
        break;
      case 'year':
        newDate.setFullYear(newDate.getFullYear() + 1);
        break;
    }
    setCurrentDate(newDate);
  };

  return (
    <div className="min-h-screen bg-background transition-colors">
      <Header />
      
      <main className="max-w-4xl mx-auto px-4 py-6 space-y-6 pb-32">
        <BalanceCard balance={balance} />
        
        <StatsCards 
          income={totalIncome} 
          expenses={totalExpenses}
          onIncomeClick={handleIncomeClick}
          onExpenseClick={handleExpenseClick}
        />

        <PeriodFilter
          periodType={periodType}
          onPeriodTypeChange={setPeriodType}
          currentDate={currentDate}
          onPrevious={handlePreviousPeriod}
          onNext={handleNextPeriod}
        />
        
        <TransactionList 
          transactions={filteredTransactions} 
          onDelete={deleteTransaction}
        />
      </main>

      {/* Centered Floating Add Button */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40">
        <Button
          onClick={() => {
            setTransactionType('expense');
            setIsAddSheetOpen(true);
          }}
          size="lg"
          className="h-16 w-16 rounded-full shadow-2xl hover:scale-110 transition-transform"
        >
          <Plus className="h-8 w-8" />
        </Button>
      </div>

      <AddTransactionSheet
        isOpen={isAddSheetOpen}
        onClose={() => setIsAddSheetOpen(false)}
        onAdd={addTransaction}
        initialType={transactionType}
      />
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;