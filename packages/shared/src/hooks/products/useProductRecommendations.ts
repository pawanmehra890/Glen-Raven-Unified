// packages/shared/src/hooks/product/useProductRecommendations.ts

import { useCallback, useEffect, useState } from 'react';
import { getProductRecommendations } from '../../api/product';
import type { ProductRecommendationsResponse } from '../../types/product';

type UseProductRecommendationsOptions = {
  autoFetch?: boolean; // default true
};

export function useProductRecommendations(
  options?: UseProductRecommendationsOptions
) {
  const [data, setData] = useState<ProductRecommendationsResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<Error | null>(null);

  const fetchProductRecommendations = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const res = await getProductRecommendations();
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
    fetchProductRecommendations();
  }, [fetchProductRecommendations, options?.autoFetch]);

  return {
    data,
    isLoading,
    error,
    refetch: fetchProductRecommendations,
  };
}
