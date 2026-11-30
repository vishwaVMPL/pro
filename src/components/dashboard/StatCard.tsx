import type { ReactNode } from 'react';
import { cn } from '../../utils/cn';

interface StatCardProps {
  label: string;
  value: string;
  helperText?: string;
  tone?: 'neutral' | 'positive' | 'negative' | 'warning';
  icon?: ReactNode;
  className?: string;
}

const toneClasses: Record<NonNullable<StatCardProps['tone']>, string> = {
  neutral: 'text-slate-900 dark:text-slate-100',
  positive: 'text-emerald-600 dark:text-emerald-400',
  negative: 'text-red-600 dark:text-red-400',
  warning: 'text-amber-600 dark:text-amber-400',
};

export function StatCard({
  label,
  value,
  helperText,
  tone = 'neutral',
  icon,
  className,
}: StatCardProps) {
  return (
    <div
      className={cn(
        'rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900',
        className
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">{label}</span>
        {icon && <span className="text-slate-400 dark:text-slate-500">{icon}</span>}
      </div>
      <div
        className={cn(
          'mt-2.5 font-mono text-2xl font-semibold tracking-tight tabular-nums',
          toneClasses[tone]
        )}
      >
        {value}
      </div>
      {helperText && (
        <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">{helperText}</p>
      )}
    </div>
  );
}
