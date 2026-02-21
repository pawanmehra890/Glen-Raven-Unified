import { useMutation } from '@tanstack/react-query';
import type {
  ModifyFulfillmentOptionsPayload,
  ModifyFulfillmentOptionsResponse,
} from '../../types/orders';
import { modifyFulfillmentOptions } from '@glen-raven/shared/api/order';

interface UseModifyFulfillmentOptionsOptions {
  onSuccess?: (
    response: ModifyFulfillmentOptionsResponse,
    variables: ModifyFulfillmentOptionsPayload
  ) => void | Promise<void>;
  onError?: (error: Error) => void;
}

export const useModifyFulfillmentOptions = (
  options?: UseModifyFulfillmentOptionsOptions
) => {
  const mutation = useMutation({
    mutationFn: modifyFulfillmentOptions,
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
