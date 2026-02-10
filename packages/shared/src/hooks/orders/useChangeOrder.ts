import { useMutation } from '@tanstack/react-query';
import type {
  ChangeOrderPayload,
  ChangeOrderResponse,
  OrderLevel,
} from '../../types/orders';
import { changeOrder } from '@glen-raven/shared/api/order';

interface UseChangeOrderOptions {
  onSuccess?: (
    response: ChangeOrderResponse,
    variables: ChangeOrderPayload
  ) => void | Promise<void>;
  onError?: (error: Error) => void;
}

/** Use for both line-level and header-level; selects endpoint by level */
export const useChangeOrder = (
  level: OrderLevel,
  options?: UseChangeOrderOptions
) => {
  const mutation = useMutation({
    mutationFn: (payload: ChangeOrderPayload) => changeOrder(payload, level),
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
