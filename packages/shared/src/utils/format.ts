/**
 * Format a quantity value in US format with fixed decimal places.
 * e.g. 1 → "1.00", 2.5 → "2.50", "3" → "3.00"
 * @param value - Number or string (e.g. user input)
 * @param decimals - Number of decimal places (default 2)
 * @returns Formatted string suitable for display and storage
 */
export function formatQuantityUS(
  value: number | string,
  decimals: number = 2
): string {
  const num = typeof value === 'string' ? parseFloat(value) : value;
  if (Number.isNaN(num) || num < 0) return '0.00';
  return num.toFixed(decimals);
}
