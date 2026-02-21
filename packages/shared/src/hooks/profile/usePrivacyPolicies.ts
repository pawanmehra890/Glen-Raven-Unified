import { useCallback, useEffect, useState } from 'react';
import { getPrivacyPolicies } from '../../api/profile';
import type { PrivacyPoliciesResponse } from '../../types/profile';

type UsePrivacyPoliciesOptions = {
  autoFetch?: boolean; // default true
};

export function usePrivacyPolicies(options?: UsePrivacyPoliciesOptions) {
  const [data, setData] = useState<PrivacyPoliciesResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<Error | null>(null);

  const fetchPrivacyPolicies = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const res = await getPrivacyPolicies();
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
    fetchPrivacyPolicies().catch(() => {
      // Error already stored in state; avoid uncaught rejection (e.g. 401 on login screen)
    });
  }, [fetchPrivacyPolicies, options?.autoFetch]);

  return {
    data,
    isLoading,
    error,
    refetch: fetchPrivacyPolicies,
  };
}
