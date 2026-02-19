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
 * Format a date as "X min ago", "1 hour ago", "4 hours ago", etc.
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

  if (sec < 60) return 'Just now';
  if (min < 60) return min === 1 ? '1 min ago' : `${min} min ago`;
  if (hour < 24) return hour === 1 ? '1 hour ago' : `${hour} hours ago`;
  if (day < 7) return day === 1 ? '1 day ago' : `${day} days ago`;
  return date.toLocaleDateString();
}
