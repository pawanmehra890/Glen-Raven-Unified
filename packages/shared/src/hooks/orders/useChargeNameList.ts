import { useMutation } from '@tanstack/react-query';
import type {
  ChargeNameListPayload,
  ChargeNameListResponse,
  OrderLevel,
} from '../../types/orders';
import { getChargeNameList } from '@glen-raven/shared/api/order';

interface UseChargeNameListOptions {
  onSuccess?: (
    response: ChargeNameListResponse,
    variables: ChargeNameListPayload
  ) => void | Promise<void>;
  onError?: (error: Error) => void;
}

/** Use for both line-level and header-level; selects endpoint by level */
export const useChargeNameList = (
  level: OrderLevel,
  options?: UseChargeNameListOptions
) => {
  const mutation = useMutation({
    mutationFn: (payload: ChargeNameListPayload) =>
      getChargeNameList(payload, level),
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
