/**
 * Formats an integer amount in paise (1/100 INR) to a locale-aware INR currency string.
 * All financial arithmetic uses integer paise to eliminate floating-point drift.
 */
export function formatPaiseToINR(paise: number, options?: { showSign?: boolean }): string {
  const safePaise = Number.isFinite(paise) ? Math.round(paise) : 0;
  const absRupees = Math.abs(safePaise) / 100;
  const formatted = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(absRupees);

  if (safePaise < 0) {
    return `-${formatted}`;
  }
  if (options?.showSign && safePaise > 0) {
    return `+${formatted}`;
  }
  return formatted;
}

/**
 * Converts a decimal rupee input (string or number) safely into integer paise.
 */
export function rupeesToPaise(rupees: number | string): number {
  const parsed = typeof rupees === 'string' ? Number.parseFloat(rupees) : rupees;
  if (!Number.isFinite(parsed)) {
    return 0;
  }
  return Math.round(parsed * 100);
}

/**
 * Converts integer paise back to a 2-decimal string for controlled form inputs.
 */
export function paiseToRupeeString(paise: number): string {
  if (!Number.isFinite(paise)) {
    return '0.00';
  }
  return (Math.round(paise) / 100).toFixed(2);
}
