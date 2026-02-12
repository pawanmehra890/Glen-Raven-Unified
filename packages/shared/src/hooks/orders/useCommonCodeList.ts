import { useMutation } from '@tanstack/react-query';
import type {
  CommonCodeListPayload,
  CommonCodeListResponse,
  OrderLevel,
} from '../../types/orders';
import { getCommonCodeList } from '@glen-raven/shared/api/order';

interface UseCommonCodeListOptions {
  onSuccess?: (
    response: CommonCodeListResponse,
    variables: CommonCodeListPayload
  ) => void | Promise<void>;
  onError?: (error: Error) => void;
}

/** Use for both line-level and header-level; selects endpoint by level */
export const useCommonCodeList = (
  level: OrderLevel,
  options?: UseCommonCodeListOptions
) => {
  const mutation = useMutation({
    mutationFn: (payload: CommonCodeListPayload) =>
      getCommonCodeList(payload, level),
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
