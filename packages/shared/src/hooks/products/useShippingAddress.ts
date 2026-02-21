import { useCallback, useEffect, useState } from 'react';

import type {
  ShippingAddressPayload,
  ShippingAddressResponse,
} from '../../types/product';
import { fetchShippingAddress } from '../../api/product';

type Options = {
  autoFetch?: boolean;
};

export function useShippingAddress(options: Options = {}) {
  const { autoFetch = true } = options;

  const [data, setData] = useState<ShippingAddressResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(autoFetch);
  const [error, setError] = useState<Error | null>(null);

  const refetch = useCallback(
    async (
      payload: ShippingAddressPayload = {
        WCToken:
          '98440%2CGnXmP5m2SHJ%2Fxuez7z3DDERaZNNDdvX54f6te6zl4P25SZl2KDWedRz8weneXSSpki5jnFeGSznq9J4w1joaKntjvPYWaJEPg%2Bu8tcj19seUE83o6RmAkh6GpnGLHq6naA8bZPi4X0qd4905H%2FYhjQ81qTn8%2Ftxu7XpLLCDzjOVwUN1EQJXYWbR8pj6kNF6MCOkJo2VKIFoJ4ut13N2hbWSVzR8fd2tl7o8s3oMVQzPC6OOVMTdtbeScUDCfrVIw',
        WCTrustedToken:
          '98440%2CyKV2C9f4F9dqnFs%2BqBPXuxvBp9cFq2KcSGl3S3xVX3Q%3D',
      }
    ) => {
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
    },
    []
  );

  useEffect(() => {
    if (!autoFetch) return;
    refetch({}).catch(() => {});
  }, [autoFetch, refetch]);

  return { data, isLoading, error, refetch };
}
