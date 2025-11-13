import { useState, useEffect } from 'react';
import { Transaction, EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '../App';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from './ui/sheet';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { UtensilsCrossed, Car, ShoppingBag, Tv, Receipt, Heart, MoreHorizontal, Briefcase, Laptop, TrendingUp, Gift } from 'lucide-react';

interface AddTransactionSheetProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (transaction: Omit<Transaction, 'id' | 'timestamp'>) => void;
  initialType?: 'expense' | 'income';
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

export function AddTransactionSheet({ isOpen, onClose, onAdd, initialType = 'expense' }: AddTransactionSheetProps) {
  const [type, setType] = useState<'expense' | 'income'>(initialType);
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  // Update type when initialType changes and sheet opens
  useEffect(() => {
    if (isOpen) {
      setType(initialType);
      setCategory(''); // Reset category when type changes
    }
  }, [isOpen, initialType]);

  const categories = type === 'expense' ? EXPENSE_CATEGORIES : INCOME_CATEGORIES;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!amount || !category) return;

    onAdd({
      type,
      amount: parseFloat(amount),
      category,
      description,
      date,
    });

    // Reset form
    setAmount('');
    setCategory('');
    setDescription('');
    setDate(new Date().toISOString().split('T')[0]);
    onClose();
  };

  const handleTabChange = (value: string) => {
    setType(value as 'expense' | 'income');
    setCategory(''); // Reset category when switching tabs
  };

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent side="bottom" className="h-[90vh] rounded-t-3xl flex flex-col">
        <SheetHeader>
          <SheetTitle>Add Transaction</SheetTitle>
        </SheetHeader>

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto mt-6 space-y-6 pb-6">
          <Tabs value={type} onValueChange={handleTabChange}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger 
                value="expense"
                className="data-[state=active]:bg-red-500/10 data-[state=active]:text-red-600 dark:data-[state=active]:text-red-400"
              >
                Expense
              </TabsTrigger>
              <TabsTrigger 
                value="income"
                className="data-[state=active]:bg-green-500/10 data-[state=active]:text-green-600 dark:data-[state=active]:text-green-400"
              >
                Income
              </TabsTrigger>
            </TabsList>

            <TabsContent value={type} className="space-y-6 mt-6">
              <div className="space-y-2">
                <Label htmlFor="amount">Amount (€)</Label>
                <div className="relative">
                  <Input
                    id="amount"
                    type="number"
                    step="0.01"
                    placeholder="0.00"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className={`text-2xl h-14 pr-12 ${
                      type === 'expense' 
                        ? 'border-red-500/30 focus-visible:ring-red-500/20' 
                        : 'border-green-500/30 focus-visible:ring-green-500/20'
                    }`}
                    required
                    autoFocus
                  />
                  <span className={`absolute right-4 top-1/2 -translate-y-1/2 ${
                    type === 'expense' ? 'text-red-500' : 'text-green-500'
                  }`}>
                    {type === 'expense' ? '-' : '+'}
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Category</Label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {categories.map((cat) => {
                    const Icon = iconMap[cat.icon];
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setCategory(cat.id)}
                        className={`flex items-center gap-3 p-4 rounded-xl border-2 transition-all ${
                          category === cat.id
                            ? type === 'expense'
                              ? 'border-red-500 bg-red-500/5'
                              : 'border-green-500 bg-green-500/5'
                            : 'border-border hover:border-primary/50'
                        }`}
                      >
                        <Icon className="h-5 w-5 flex-shrink-0" />
                        <span className="text-sm truncate">{cat.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description (Optional)</Label>
                <Input
                  id="description"
                  placeholder="e.g., Lunch at cafe"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="date">Date</Label>
                <Input
                  id="date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                />
              </div>

              <Button 
                type="submit" 
                className={`w-full h-12 rounded-xl ${
                  type === 'expense'
                    ? 'bg-red-500 hover:bg-red-600 dark:bg-red-600 dark:hover:bg-red-700'
                    : 'bg-green-500 hover:bg-green-600 dark:bg-green-600 dark:hover:bg-green-700'
                }`}
                disabled={!amount || !category}
              >
                Add {type === 'expense' ? 'Expense' : 'Income'}
              </Button>
            </TabsContent>
          </Tabs>
        </form>
      </SheetContent>
    </Sheet>
  );
}