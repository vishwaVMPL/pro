import { cn } from '../../utils/cn';
import { formatPaiseToINR } from '../../utils/formatCurrency';

interface BudgetProgressBarProps {
  category: string;
  spentPaise: number;
  limitPaise: number;
}

export function getBudgetStatus(utilizationPct: number): {
  label: string;
  barClass: string;
  textClass: string;
} {
  if (utilizationPct > 100) {
    return {
      label: 'Exceeded',
      barClass: 'bg-red-600 dark:bg-red-500',
      textClass: 'text-red-600 dark:text-red-400',
    };
  }
  if (utilizationPct >= 90) {
    return {
      label: 'Critical',
      barClass: 'bg-red-500 dark:bg-red-400',
      textClass: 'text-red-600 dark:text-red-400',
    };
  }
  if (utilizationPct >= 70) {
    return {
      label: 'Warning',
      barClass: 'bg-amber-500 dark:bg-amber-400',
      textClass: 'text-amber-600 dark:text-amber-400',
    };
  }
  return {
    label: 'Normal',
    barClass: 'bg-emerald-600 dark:bg-emerald-500',
    textClass: 'text-emerald-600 dark:text-emerald-400',
  };
}

export function BudgetProgressBar({
  category,
  spentPaise,
  limitPaise,
}: BudgetProgressBarProps) {
  const safeLimit = Math.max(limitPaise, 1);
  const rawPct = Math.round((spentPaise / safeLimit) * 100);
  const clampedWidth = Math.min(rawPct, 100);
  const remainingPaise = limitPaise - spentPaise;
  const status = getBudgetStatus(rawPct);

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-4 text-sm">
        <span className="font-medium text-slate-900 dark:text-slate-100">{category}</span>
        <div className="flex items-center gap-2 text-xs tabular-nums">
          <span className={cn('font-semibold', status.textClass)}>
            {status.label} ({rawPct}%)
          </span>
          <span className="text-slate-400" aria-hidden="true">
            ·
          </span>
          <span className="text-slate-600 dark:text-slate-300 font-mono">
            {formatPaiseToINR(spentPaise)} / {formatPaiseToINR(limitPaise)}
          </span>
        </div>
      </div>

      <div
        className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"
        role="progressbar"
        aria-valuenow={rawPct}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`${category} budget utilization`}
      >
        <div
          className={cn('h-full rounded-full transition-all duration-300', status.barClass)}
          style={{ width: `${clampedWidth}%` }}
        />
      </div>

      <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
        {remainingPaise >= 0
          ? `${formatPaiseToINR(remainingPaise)} remaining this month`
          : `Exceeded by ${formatPaiseToINR(Math.abs(remainingPaise))}`}
      </p>
    </div>
  );
}
