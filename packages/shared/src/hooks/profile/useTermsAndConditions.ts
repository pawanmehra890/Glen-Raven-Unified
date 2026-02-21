import { useCallback, useEffect, useState } from 'react';
import { getTermsAndConditions } from '../../api/profile';
import type { TermsAndConditionsResponse } from '../../types/profile';

type UseTermsAndConditionsOptions = {
  autoFetch?: boolean; // default true
};

export function useTermsAndConditions(options?: UseTermsAndConditionsOptions) {
  const [data, setData] = useState<TermsAndConditionsResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<Error | null>(null);

  const fetchTermsAndConditions = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const res = await getTermsAndConditions();
      setData(res);
      return res;
    } catch (e: any) {
      const err = e instanceof Error ? e : new Error(String(e));
      setError(err);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (options?.autoFetch === false) return;
    fetchTermsAndConditions().catch(() => {
      // Error already stored in state; avoid uncaught rejection (e.g. 401 on login screen)
    });
  }, [fetchTermsAndConditions, options?.autoFetch]);

  return {
    data,
    isLoading,
    error,
    refetch: fetchTermsAndConditions,
  };
}
