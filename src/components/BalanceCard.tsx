import { motion } from 'motion/react';

interface BalanceCardProps {
  balance: number;
}

export function BalanceCard({ balance }: BalanceCardProps) {
  const isPositive = balance >= 0;

  const gradientClass = isPositive
    ? 'from-green-500 to-emerald-600 dark:from-green-400 dark:to-emerald-500'
    : 'from-red-500 to-rose-600 dark:from-red-400 dark:to-rose-500';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${gradientClass} p-8 text-white shadow-lg flex items-center justify-center`}
      style={{ minHeight: '200px' }} // optional for consistent height
    >
      <div className="relative z-10 text-center">
        <motion.h2
          key={balance}
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-4xl font-semibold tracking-tight"
        >
          {isPositive ? '+' : ''}
          {balance.toFixed(2)} €
        </motion.h2>
      </div>

      {/* Decorative circles */}
      <div className="absolute -right-12 -top-12 w-48 h-48 bg-white/10 rounded-full blur-2xl" />
      <div className="absolute -left-12 -bottom-12 w-48 h-48 bg-white/10 rounded-full blur-2xl" />
    </motion.div>
  );
}
