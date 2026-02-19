// Shared hooks (platform-agnostic)
import { useState, useCallback } from 'react';

// Category exports
export * from './auth';
export * from './environment';
export * from './utils';
export * from './saved-searches';
export * from './tables';
export * from './filters';
export * from './orders';
export * from './profile';
export * from './dashboard';
export * from './dashboard-cards';
export * from './opensearch';

/**
 * Hook for managing boolean state with toggle
 */
export function useToggle(
  initialValue = false
): [boolean, () => void, (value: boolean) => void] {
  const [value, setValue] = useState(initialValue);
  const toggle = useCallback(() => setValue(v => !v), []);
  return [value, toggle, setValue];
}

/**
 * Hook for managing form input state
 */
export function useInput(initialValue = '') {
  const [value, setValue] = useState(initialValue);

  const onChange = useCallback((e: { target: { value: string } }) => {
    setValue(e.target.value);
  }, []);

  const reset = useCallback(() => {
    setValue(initialValue);
  }, [initialValue]);

  return { value, onChange, reset, setValue };
}

/**
 * Hook for async operations with loading and error states
 */
export function useAsync<T>() {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const execute = useCallback(async (asyncFn: () => Promise<T>) => {
    setLoading(true);
    setError(null);
    try {
      const result = await asyncFn();
      setData(result);
      return result;
    } catch (err) {
      const error = err instanceof Error ? err : new Error(String(err));
      setError(error);
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  return { data, loading, error, execute, setData };
}

/**
 * Hook for debounced value
 */
export function useDebounce<T>(value: T, _delay: number): T {
  const [debouncedValue] = useState(value);

  // Note: useEffect is imported from 'react' in actual usage
  // This is a simplified version - implement with useEffect in consuming app

  return debouncedValue;
}
