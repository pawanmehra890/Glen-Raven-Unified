import { useCallback, useEffect, useState } from 'react';
import { getCustomerCareDetails } from '../../api/profile';
import type { CustomerCareDetailsResponse } from '../../types/profile';

type UseCustomerCareDetailsOptions = {
  autoFetch?: boolean; // default true
};

export function useCustomerCareDetails(
  options?: UseCustomerCareDetailsOptions
) {
  const [data, setData] = useState<CustomerCareDetailsResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<Error | null>(null);

  const fetchCustomerCareDetails = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const res = await getCustomerCareDetails();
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
    fetchCustomerCareDetails();
  }, [fetchCustomerCareDetails, options?.autoFetch]);

  return {
    data,
    isLoading,
    error,
    refetch: fetchCustomerCareDetails,
  };
}
