import { useMutation } from '@tanstack/react-query';
import type {
  OrderListPayload,
  OrderListResponse,
} from '../../types/orders';
import { getOrderList } from '@glen-raven/shared/api/order';

interface UseOrderListOptions {
  onSuccess?: (
    response: OrderListResponse,
    variables: OrderListPayload
  ) => void | Promise<void>;
  onError?: (error: Error) => void;
}

export const useOrderList = (options?: UseOrderListOptions) => {
  const mutation = useMutation({
    mutationFn: getOrderList,
    onSuccess: async (response, variables) => {
      await options?.onSuccess?.(response, variables);
    },
    onError: error => {
      options?.onError?.(error as Error);
    },
  });

  return {
    mutate: mutation.mutate,
    mutateAsync: mutation.mutateAsync,
    isSubmitting: mutation.isPending,
    isSuccess: mutation.isSuccess,
    isError: mutation.isError,
    error: mutation.error,
    data: mutation.data,
    reset: mutation.reset,
  };
};
