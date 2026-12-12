export * from './materialBalance';
export * from './treatmentMetrics';
export * from './economics';
export * from './csv';

/**
 * Formats numbers to clean precision with fallback
 */
export function formatNumber(val: number | undefined | null, decimals: number = 2): string {
  if (val === undefined || val === null || isNaN(val)) return '—';
  return val.toLocaleString('en-IN', {
    minimumFractionDigits: 0,
    maximumFractionDigits: decimals,
  });
}

/**
 * Safe percentage formatting
 */
export function formatPercent(val: number | undefined | null, decimals: number = 1): string {
  if (val === undefined || val === null || isNaN(val)) return '—%';
  return `${val.toFixed(decimals)}%`;
}
