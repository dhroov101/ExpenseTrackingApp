import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from './ui/button';
import { Tabs, TabsList, TabsTrigger } from './ui/tabs';

export type PeriodType = 'day' | 'month' | 'year';

interface PeriodFilterProps {
  periodType: PeriodType;
  onPeriodTypeChange: (type: PeriodType) => void;
  currentDate: Date;
  onPrevious: () => void;
  onNext: () => void;
}

export function PeriodFilter({
  periodType,
  onPeriodTypeChange,
  currentDate,
  onPrevious,
  onNext,
}: PeriodFilterProps) {
  const formatDate = () => {
    switch (periodType) {
      case 'day':
        return currentDate.toLocaleDateString('en-US', {
          weekday: 'short',
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        });
      case 'month':
        return currentDate.toLocaleDateString('en-US', {
          month: 'long',
          year: 'numeric',
        });
      case 'year':
        return currentDate.getFullYear().toString();
    }
  };

  const isToday = () => {
    const today = new Date();
    return (
      currentDate.getDate() === today.getDate() &&
      currentDate.getMonth() === today.getMonth() &&
      currentDate.getFullYear() === today.getFullYear()
    );
  };

  const isFuture = () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return currentDate > today;
  };

  return (
    <div className="space-y-4">
      <Tabs value={periodType} onValueChange={(v) => onPeriodTypeChange(v as PeriodType)}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="day">Day</TabsTrigger>
          <TabsTrigger value="month">Month</TabsTrigger>
          <TabsTrigger value="year">Year</TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="flex items-center justify-between bg-card rounded-2xl p-4 border border-border">
        <Button
          variant="ghost"
          size="icon"
          onClick={onPrevious}
          className="rounded-full"
        >
          <ChevronLeft className="h-5 w-5" />
        </Button>

        <div className="text-center">
          <p className="text-foreground">{formatDate()}</p>
          {periodType === 'day' && isToday() && (
            <p className="text-xs text-muted-foreground mt-1">Today</p>
          )}
        </div>

        <Button
          variant="ghost"
          size="icon"
          onClick={onNext}
          disabled={isFuture()}
          className="rounded-full"
        >
          <ChevronRight className="h-5 w-5" />
        </Button>
      </div>
    </div>
  );
}
