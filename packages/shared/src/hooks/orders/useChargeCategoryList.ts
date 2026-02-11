import { useMutation } from '@tanstack/react-query';
import type {
  ChargeCategoryListPayload,
  ChargeCategoryListResponse,
  OrderLevel,
} from '../../types/orders';
import { getChargeCategoryList } from '@glen-raven/shared/api/order';

interface UseChargeCategoryListOptions {
  onSuccess?: (
    response: ChargeCategoryListResponse,
    variables: ChargeCategoryListPayload
  ) => void | Promise<void>;
  onError?: (error: Error) => void;
}

/** Use for both line-level and header-level; selects endpoint by level */
export const useChargeCategoryList = (
  level: OrderLevel,
  options?: UseChargeCategoryListOptions
) => {
  const mutation = useMutation({
    mutationFn: (payload: ChargeCategoryListPayload) =>
      getChargeCategoryList(payload, level),
    onSuccess: async (response, variables) => {
      await options?.onSuccess?.(response, variables);
    },
    onError: error => {
      options?.onError?.(error as Error);
    },
  });

  return {
    mutate: mutation.mutate,
    isSubmitting: mutation.isPending,
    isSuccess: mutation.isSuccess,
    isError: mutation.isError,
    error: mutation.error,
    data: mutation.data,
    reset: mutation.reset,
  };
};
