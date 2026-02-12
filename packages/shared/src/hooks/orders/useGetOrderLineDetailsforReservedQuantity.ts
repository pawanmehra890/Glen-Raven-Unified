import { useMutation } from '@tanstack/react-query';
import type {
  GetOrderLineDetailsForReservedQuantityPayload,
  GetOrderLineDetailsForReservedQuantityResponse,
} from '../../types/orders';
import { getOrderLineDetailsForReservedQuantity } from '@glen-raven/shared/api/order';

interface UseGetOrderLineDetailsforReservedQuantityOptions {
  onSuccess?: (
    response: GetOrderLineDetailsForReservedQuantityResponse,
    variables: GetOrderLineDetailsForReservedQuantityPayload
  ) => void | Promise<void>;
  onError?: (error: Error) => void;
}

export const useGetOrderLineDetailsforReservedQuantity = (
  options?: UseGetOrderLineDetailsforReservedQuantityOptions
) => {
  const mutation = useMutation({
    mutationFn: getOrderLineDetailsForReservedQuantity,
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
