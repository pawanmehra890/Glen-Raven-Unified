// packages/shared/src/hooks/products/useDeliveryEstimate.ts

import { useCallback, useEffect, useRef, useState } from 'react';
import type {
  DeliveryEstimatePayload,
  DeliveryEstimateResponse,
} from '../../types/product';
import { fetchDeliveryEstimate } from '../../api/product';

type UseDeliveryEstimateArgs = {
  autoFetch?: boolean;
  payload: DeliveryEstimatePayload;
};

export function useDeliveryEstimate({
  autoFetch = true,
  payload,
}: UseDeliveryEstimateArgs) {
  const [data, setData] = useState<DeliveryEstimateResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<unknown>(null);

  const mountedRef = useRef(true);
  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const refetch = useCallback(
    async (overridePayload?: DeliveryEstimatePayload) => {
      setIsLoading(true);
      setError(null);
      try {
        const res = await fetchDeliveryEstimate(overridePayload ?? payload);
        if (!mountedRef.current) return res;
        setData(res);
        return res;
      } catch (e: any) {
        if (!mountedRef.current) throw e;
        setError(e);
        throw e;
      } finally {
        if (mountedRef.current) setIsLoading(false);
      }
    },
    [payload]
  );

  useEffect(() => {
    if (!autoFetch) return;
    refetch().catch(() => {});
  }, [autoFetch, refetch]);

  return { data, isLoading, error, refetch };
}
