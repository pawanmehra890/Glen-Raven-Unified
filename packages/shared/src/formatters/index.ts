import { format, isValid } from 'date-fns';

/**
 * Formats a number as USD currency.
 * @example 1234.56 -> "$1,234.56"
 */
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};

/**
 * Formats a 10-digit phone number string to US standard format (555) 123-4567.
 * strips non-numeric characters first.
 */
export const formatPhoneNumber = (phone: string): string => {
  const cleaned = ('' + phone).replace(/\D/g, '');
  const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
  if (match) {
    return '(' + match[1] + ') ' + match[2] + '-' + match[3];
  }
  return phone;
};

/**
 * Formats a full name to Title Case.
 * @example formatName("john", "doe") -> "John Doe"
 */
export const formatName = (
  first: string,
  last: string,
  middle?: string
): string => {
  const capitalize = (s: string) =>
    s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();

  const formattedFirst = capitalize(first);
  const formattedLast = capitalize(last);

  if (middle) {
    const formattedMiddle = capitalize(middle);
    return `${formattedFirst} ${formattedMiddle}. ${formattedLast}`;
  }

  return `${formattedFirst} ${formattedLast}`;
};

/**
 * Formats a date. Default format: "Mon, 28 May 10:30 AM"
 * @param date - Date object, timestamp, or string
 * @param options.includeTime - If true, adds time (default true for order display)
 * @param options.fallback - Shown when date is invalid (default: formatted current date)
 */
export const formatDate = (
  date: Date | string | number | null | undefined,
  options?: { includeTime?: boolean; fallback?: string }
): string => {
  const d = date != null ? new Date(date) : new Date();
  const valid = isValid(d);
  const useDate = valid ? d : new Date();
  const formatString = options?.includeTime !== false
    ? 'EEE, d MMM h:mm a'
    : 'EEE, d MMM';
  const result = format(useDate, formatString);
  return valid ? result : (options?.fallback ?? result);
};

/**
 * Formats US address components into a single line.
 */
export const formatAddress = (
  street: string,
  city: string,
  state: string,
  zip: string,
  apt?: string
): string => {
  const streetPart = apt ? `${street} ${apt}` : street;
  return `${streetPart}, ${city}, ${state} ${zip}`;
};

/**
 * Formats a 9-digit SSN.
 * @param mask - If true, returns ***-**-1234
 */
export const formatSSN = (ssn: string, mask: boolean = true): string => {
  const cleaned = ssn.replace(/\D/g, '');
  if (cleaned.length !== 9) return ssn;

  if (mask) {
    return `***-**-${cleaned.slice(5)}`;
  }

  return `${cleaned.slice(0, 3)}-${cleaned.slice(3, 5)}-${cleaned.slice(5)}`;
};

/**
 * Formats a US Zip Code (5 or 9 digit).
 */
export const formatZipCode = (zip: string): string => {
  const cleaned = zip.replace(/\D/g, '');

  if (cleaned.length === 9) {
    return `${cleaned.slice(0, 5)}-${cleaned.slice(5)}`;
  }

  return cleaned.slice(0, 5);
};

/**
 * Formats a decimal value as a percentage.
 * @example 0.123 -> "12.3%"
 */
export const formatPercentage = (
  value: number,
  decimals: number = 1
): string => {
  return `${(value * 100).toFixed(decimals)}%`;
};
