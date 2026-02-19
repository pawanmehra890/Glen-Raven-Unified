import { useCallback, useEffect, useState } from 'react';

import type { ShippingAddressPayload, ShippingAddressResponse } from '../../types/product';
import { fetchShippingAddress } from '../../api/product';

type Options = {
  autoFetch?: boolean;
};

export function useShippingAddress(options: Options = {}) {
  const { autoFetch = true } = options;

  const [data, setData] = useState<ShippingAddressResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(autoFetch);
  const [error, setError] = useState<Error | null>(null);

  const refetch = useCallback(async (payload: ShippingAddressPayload = {}) => {
    setIsLoading(true);
    setError(null);

    try {
      const res = await fetchShippingAddress(payload);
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
    if (!autoFetch) return;
    refetch({}).catch(() => {});
  }, [autoFetch, refetch]);

  return { data, isLoading, error, refetch };
}
