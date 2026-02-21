// packages/shared/src/hooks/products/usePickUpAvailable.ts

import { useCallback, useEffect, useRef, useState } from 'react';
import type {
  PickUpAvailablePayload,
  PickUpAvailableResponse,
} from '../../types/product';
import { fetchPickUpAvailable } from '../../api/product';

type UsePickUpAvailableArgs = {
  autoFetch?: boolean;
  payload: PickUpAvailablePayload;
};

export function usePickUpAvailable({
  autoFetch = true,
  payload,
}: UsePickUpAvailableArgs) {
  const [data, setData] = useState<PickUpAvailableResponse | null>(null);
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
    async (overridePayload?: PickUpAvailablePayload) => {
      setIsLoading(true);
      setError(null);
      try {
        const res = await fetchPickUpAvailable(overridePayload ?? payload);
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
