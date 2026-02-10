import { useMutation } from '@tanstack/react-query';
import type { DraftOrderPayload, DraftOrderResponse } from '../../types/orders';
import { createDraftOrder } from '@glen-raven/shared/api/order';

interface UseCreateDraftOrderOptions {
  onSuccess?: (
    response: DraftOrderResponse,
    variables: DraftOrderPayload
  ) => void | Promise<void>;
  onError?: (error: Error) => void;
}

export const useCreateDraftOrder = (options?: UseCreateDraftOrderOptions) => {
  const mutation = useMutation({
    mutationFn: createDraftOrder,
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
