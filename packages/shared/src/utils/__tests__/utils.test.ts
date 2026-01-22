import { formatCurrency, isValidEmail, isValidPassword, capitalize, truncate, debounce, isEmpty } from '../index';

describe('formatCurrency', () => {
    it('should format USD by default', () => {
        expect(formatCurrency(1234.56)).toBe('$1,234.56');
    });

    it('should format with custom currency', () => {
        expect(formatCurrency(1000, 'EUR')).toBe('€1,000.00');
    });

    it('should handle zero', () => {
        expect(formatCurrency(0)).toBe('$0.00');
    });

    it('should handle negative numbers', () => {
        expect(formatCurrency(-500)).toBe('-$500.00');
    });
});

describe('isValidEmail', () => {
    it('should validate correct email', () => {
        expect(isValidEmail('test@example.com')).toBe(true);
    });

    it('should validate email with subdomain', () => {
        expect(isValidEmail('user@mail.example.com')).toBe(true);
    });

    it('should reject email without @', () => {
        expect(isValidEmail('invalid')).toBe(false);
    });

    it('should reject email without domain', () => {
        expect(isValidEmail('test@')).toBe(false);
    });

    it('should reject empty string', () => {
        expect(isValidEmail('')).toBe(false);
    });
});

describe('isValidPassword', () => {
    it('should accept password with 8+ characters', () => {
        expect(isValidPassword('password123')).toBe(true);
    });

    it('should accept exactly 8 characters', () => {
        expect(isValidPassword('12345678')).toBe(true);
    });

    it('should reject password with less than 8 characters', () => {
        expect(isValidPassword('short')).toBe(false);
    });

    it('should reject empty string', () => {
        expect(isValidPassword('')).toBe(false);
    });
});

describe('capitalize', () => {
    it('should capitalize first letter', () => {
        expect(capitalize('hello')).toBe('Hello');
    });

    it('should handle single character', () => {
        expect(capitalize('a')).toBe('A');
    });

    it('should handle empty string', () => {
        expect(capitalize('')).toBe('');
    });

    it('should handle already capitalized', () => {
        expect(capitalize('Hello')).toBe('Hello');
    });
});

describe('truncate', () => {
    it('should not truncate short string', () => {
        expect(truncate('Hello', 10)).toBe('Hello');
    });

    it('should truncate long string with ellipsis', () => {
        expect(truncate('Hello World', 8)).toBe('Hello...');
    });

    it('should handle exact length', () => {
        expect(truncate('Hello', 5)).toBe('Hello');
    });
});

describe('isEmpty', () => {
    it('should return true for null', () => {
        expect(isEmpty(null)).toBe(true);
    });

    it('should return true for undefined', () => {
        expect(isEmpty(undefined)).toBe(true);
    });

    it('should return true for empty string', () => {
        expect(isEmpty('')).toBe(true);
    });

    it('should return true for empty array', () => {
        expect(isEmpty([])).toBe(true);
    });

    it('should return true for empty object', () => {
        expect(isEmpty({})).toBe(true);
    });

    it('should return false for non-empty string', () => {
        expect(isEmpty('hello')).toBe(false);
    });

    it('should return false for non-empty array', () => {
        expect(isEmpty([1, 2])).toBe(false);
    });

    it('should return false for non-empty object', () => {
        expect(isEmpty({ key: 'value' })).toBe(false);
    });
});

describe('debounce', () => {
    jest.useFakeTimers();

    it('should debounce function calls', () => {
        const mockFn = jest.fn();
        const debouncedFn = debounce(mockFn, 100);

        debouncedFn();
        debouncedFn();
        debouncedFn();

        expect(mockFn).not.toHaveBeenCalled();

        jest.advanceTimersByTime(100);

        expect(mockFn).toHaveBeenCalledTimes(1);
    });

    it('should pass arguments to debounced function', () => {
        const mockFn = jest.fn();
        const debouncedFn = debounce(mockFn, 100);

        debouncedFn('arg1', 'arg2');
        jest.advanceTimersByTime(100);

        expect(mockFn).toHaveBeenCalledWith('arg1', 'arg2');
    });
});
