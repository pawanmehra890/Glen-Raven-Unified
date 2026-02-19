import { useCallback, useState } from 'react';
import { addToCart } from '../../api/cart';
import type { AddToCartPayload, AddToCartResponse } from '../../types/cart';

export function useAddToCart() {
  const [data, setData] = useState<AddToCartResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<Error | null>(null);

  const execute = useCallback(async (payload: AddToCartPayload) => {
    setIsLoading(true);
    setError(null);

    try {
      const res = await addToCart(payload);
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

  return {
    data,
    isLoading,
    error,
    addToCart: execute,
  };
}
