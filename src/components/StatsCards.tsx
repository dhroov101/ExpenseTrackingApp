import { TrendingUp, TrendingDown } from 'lucide-react';
import { motion } from 'motion/react';

interface StatsCardsProps {
  income: number;
  expenses: number;
  onIncomeClick: () => void;
  onExpenseClick: () => void;
}

export function StatsCards({ income, expenses, onIncomeClick, onExpenseClick }: StatsCardsProps) {
  return (
    <div className="grid grid-cols-2 gap-4">
      <motion.button
        onClick={onIncomeClick}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-card hover:bg-accent/50 rounded-2xl p-5 border border-border transition-colors cursor-pointer text-left"
      >
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center">
            <TrendingUp className="h-5 w-5 text-green-500" />
          </div>
          <span className="text-sm text-muted-foreground">Income</span>
        </div>
        <p className="text-foreground">+{income.toFixed(2)} €</p>
      </motion.button>

      <motion.button
        onClick={onExpenseClick}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-card hover:bg-accent/50 rounded-2xl p-5 border border-border transition-colors cursor-pointer text-left"
      >
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-full bg-red-500/10 flex items-center justify-center">
            <TrendingDown className="h-5 w-5 text-red-500" />
          </div>
          <span className="text-sm text-muted-foreground">Expenses</span>
        </div>
        <p className="text-foreground">-{expenses.toFixed(2)} €</p>
      </motion.button>
    </div>
  );
}