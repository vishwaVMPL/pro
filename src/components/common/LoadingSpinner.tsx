import { cn } from '../../utils/cn';

interface LoadingSpinnerProps {
  label?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const spinnerSizes = {
  sm: 'h-4 w-4 border-2',
  md: 'h-7 w-7 border-2',
  lg: 'h-10 w-10 border-[3px]',
};

export function LoadingSpinner({ label = 'Loading...', size = 'md', className }: LoadingSpinnerProps) {
  return (
    <div className={cn('flex flex-col items-center justify-center gap-3 py-8', className)} role="status">
      <div
        className={cn(
          'animate-spin rounded-full border-emerald-600 border-t-transparent dark:border-emerald-400 dark:border-t-transparent',
          spinnerSizes[size]
        )}
      />
      {label && <span className="text-sm text-slate-500 dark:text-slate-400">{label}</span>}
    </div>
  );
}

export function SkeletonRow({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'h-10 w-full animate-pulse rounded-lg bg-slate-100 dark:bg-slate-800/70',
        className
      )}
    />
  );
}
