import { useMutation } from '@tanstack/react-query';
import type {
  FindInventoryExPayload,
  FindInventoryExResponse,
} from '../../types/orders';
import { findInventoryEx } from '@glen-raven/shared/api/order';

interface UseFindInventoryExOptions {
  onSuccess?: (
    response: FindInventoryExResponse,
    variables: FindInventoryExPayload
  ) => void | Promise<void>;
  onError?: (error: Error) => void;
}

export const useFindInventoryEx = (options?: UseFindInventoryExOptions) => {
  const mutation = useMutation({
    mutationFn: findInventoryEx,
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
