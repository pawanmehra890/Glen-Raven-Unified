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
