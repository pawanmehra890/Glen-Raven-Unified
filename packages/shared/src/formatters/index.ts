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
 * Formats a 10- or 11-digit (1+10) phone number to US format +1 (555) 123 1111.
 * Strips non-numeric characters first; leading 1 is allowed.
 * @example "+12345567890" or "2345567890" -> "+1 (234) 556 7890"
 */
export const formatPhoneNumber = (phone: string): string => {
  if (phone == null || phone === '') return '';
  const cleaned = ('' + phone).replace(/\D/g, '');
  const digits =
    cleaned.length === 11 && cleaned.startsWith('1')
      ? cleaned.slice(1)
      : cleaned;
  const match = digits.match(/^(\d{3})(\d{3})(\d{4})$/);
  if (match) {
    return '+1 (' + match[1] + ') ' + match[2] + ' ' + match[3];
  }
  return phone;
};

/**
 * Capitalizes the first letter and lowercases the rest.
 * Safe for null/undefined/empty. Use for status, labels, etc.
 * @example capitalizeFirst("AUTHORIZED") -> "Authorized", capitalizeFirst("pending") -> "Pending"
 */
export const capitalizeFirst = (value: string | null | undefined): string => {
  if (value == null || value === '') return '';
  const s = String(value);
  return s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();
};

/**
 * Formats status for display: replace underscores with spaces and title-case each word.
 * Safe for null/undefined/empty.
 * @example formatStatus("partially_paid") -> "Partially Paid", formatStatus("pending") -> "Pending"
 */
export const formatStatus = (value: string | null | undefined): string => {
  if (value == null || value === '') return '';
  const s = String(value).replace(/_/g, ' ').trim();
  return s
    .split(/\s+/)
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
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
 * Normalizes epoch to milliseconds (handles microseconds from API: values > 1e15).
 */
function epochToMs(date: Date | string | number): number {
  const num = typeof date === 'number' ? date : Number(date);
  if (Number.isNaN(num)) return NaN;
  return num > 1e15 ? num / 1000 : num;
}

/**
 * Formats a date to US standard month(short) date, year.
 * @param date - Date object, timestamp (ms or microseconds), or string
 * @param options.includeTime - If true, adds time HH:mm a
 * @param options.format - Custom date-fns format string (e.g. 'EEE, d MMM h:mm a')
 */
export const formatDate = (
  date: Date | string | number | null | undefined,
  options?: { includeTime?: boolean; fallback?: string; format?: string }
): string => {
  if (!date) return options?.fallback ?? '';

  let d: Date;

  if (date instanceof Date) {
    d = date;
  } else {
    const num = typeof date === 'number' ? date : Number(date);
    // Epoch (ms or microseconds): normalize to ms so new Date(ms) works
    if (
      !Number.isNaN(num) &&
      (typeof date === 'number' || /^\d+$/.test(String(date)))
    ) {
      const ms = num > 1e15 ? num / 1000 : num;
      d = new Date(ms);
    } else {
      d = new Date(date); // ISO string or other
    }
  }

  if (isNaN(d.getTime())) return options?.fallback ?? '';

  const formatString =
    options?.format ??
    (options?.includeTime ? 'MMM dd, yyyy hh:mm a' : 'MMM dd, yyyy');

  return format(d, formatString);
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
