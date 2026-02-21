/** Minimum valid quantity for order processing (e.g. Add to Cart) */
export const MIN_VALID_QUANTITY = 0.1;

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

/**
 * Format a date as "X min ago", "1 hour ago", "4 hours ago", "3 weeks ago", "5 months ago", etc.
 * @param createdAt - ISO date string or ms timestamp
 * @returns Human-readable relative time string
 */
export function formatTimeAgo(createdAt: string | number | undefined): string {
  if (createdAt == null) return '';
  const date =
    typeof createdAt === 'number' ? new Date(createdAt) : new Date(createdAt);
  const ms = Date.now() - date.getTime();
  if (Number.isNaN(ms) || ms < 0) return '';

  const sec = Math.floor(ms / 1000);
  const min = Math.floor(sec / 60);
  const hour = Math.floor(min / 60);
  const day = Math.floor(hour / 24);
  const week = Math.floor(day / 7);
  const month = Math.floor(day / 30);
  const year = Math.floor(day / 365);

  if (sec < 60) return 'Just now';
  if (min < 60) return min === 1 ? '1 min ago' : `${min} min ago`;
  if (hour < 24) return hour === 1 ? '1 hour ago' : `${hour} hours ago`;
  if (day < 7) return day === 1 ? '1 day ago' : `${day} days ago`;
  if (week < 4) return week === 1 ? '1 week ago' : `${week} weeks ago`;
  if (month < 12) return month === 1 ? '1 month ago' : `${month} months ago`;
  return year === 1 ? '1 year ago' : `${year} years ago`;
}

export type ValidateQuantityResult =
  | { valid: true; value: string }
  | { valid: false; message: string };

/**
 * Validates quantity for order processing (e.g. Add to Cart).
 * Reusable across product search card, cart, and any quantity input.
 * @param quantity - Raw string from input (may be trimmed by caller)
 * @returns { valid: true, value } with formatted value, or { valid: false, message } for alert/display
 */
export function validateQuantity(quantity: string): ValidateQuantityResult {
  const trimmed = quantity.trim();
  if (!trimmed) {
    return { valid: false, message: 'Please enter a quantity.' };
  }
  const num = parseFloat(trimmed);
  if (Number.isNaN(num)) {
    return { valid: false, message: 'Please enter a valid number.' };
  }
  if (num < MIN_VALID_QUANTITY) {
    return {
      valid: false,
      message: `Quantity must be at least ${MIN_VALID_QUANTITY}.`,
    };
  }
  return { valid: true, value: formatQuantityUS(num) };
}
