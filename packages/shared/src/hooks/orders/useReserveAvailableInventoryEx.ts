import { useMutation } from '@tanstack/react-query';
import type {
  ReserveAvailableInventoryExPayload,
  ReserveAvailableInventoryExResponse,
} from '../../types/orders';
import { reserveAvailableInventoryEx } from '@glen-raven/shared/api/order';

interface UseReserveAvailableInventoryExOptions {
  onSuccess?: (
    response: ReserveAvailableInventoryExResponse,
    variables: ReserveAvailableInventoryExPayload
  ) => void | Promise<void>;
  onError?: (error: Error) => void;
}

export const useReserveAvailableInventoryEx = (
  options?: UseReserveAvailableInventoryExOptions
) => {
  const mutation = useMutation({
    mutationFn: reserveAvailableInventoryEx,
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
