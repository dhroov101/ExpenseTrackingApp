import { Transaction, EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '../App';
import { Trash2, UtensilsCrossed, Car, ShoppingBag, Tv, Receipt, Heart, MoreHorizontal, Briefcase, Laptop, TrendingUp, Gift } from 'lucide-react';
import { Button } from './ui/button';

interface TransactionItemProps {
  transaction: Transaction;
  onDelete: (id: string) => void;
}

const iconMap: Record<string, any> = {
  UtensilsCrossed,
  Car,
  ShoppingBag,
  Tv,
  Receipt,
  Heart,
  MoreHorizontal,
  Briefcase,
  Laptop,
  TrendingUp,
  Gift,
};

export function TransactionItem({ transaction, onDelete }: TransactionItemProps) {
  const categories = transaction.type === 'expense' ? EXPENSE_CATEGORIES : INCOME_CATEGORIES;
  const category = categories.find(c => c.id === transaction.category);
  const Icon = category ? iconMap[category.icon] : MoreHorizontal;
  
  const date = new Date(transaction.date);
  const formattedDate = date.toLocaleDateString('en-US', { 
    month: 'short', 
    day: 'numeric',
    year: date.getFullYear() !== new Date().getFullYear() ? 'numeric' : undefined
  });

  const isExpense = transaction.type === 'expense';

  return (
    <div className="group bg-card hover:bg-accent/50 transition-colors rounded-2xl p-4 border border-border flex items-center gap-4">
      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
        isExpense ? 'bg-red-500/10' : 'bg-green-500/10'
      }`}>
        <Icon className={`h-5 w-5 ${isExpense ? 'text-red-500' : 'text-green-500'}`} />
      </div>
      
      <div className="flex-1 min-w-0">
        <p className="text-foreground truncate">
          {transaction.description || category?.name || 'Transaction'}
        </p>
        <p className="text-sm text-muted-foreground">{formattedDate}</p>
      </div>
      
      <div className="flex items-center gap-3">
        <p className={`${isExpense ? 'text-red-500' : 'text-green-500'}`}>
          {isExpense ? '-' : '+'}{transaction.amount.toFixed(2)} €
        </p>
        
        <Button
          variant="ghost"
          size="icon"
          onClick={() => onDelete(transaction.id)}
          className="opacity-0 group-hover:opacity-100 transition-opacity h-8 w-8"
        >
          <Trash2 className="h-4 w-4 text-destructive" />
        </Button>
      </div>
    </div>
  );
}
