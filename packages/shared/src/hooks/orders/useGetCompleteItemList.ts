import { useMutation } from '@tanstack/react-query';
import type {
  GetCompleteItemListPayload,
  GetCompleteItemListResponse,
} from '../../types/orders';
import { getCompleteItemList } from '@glen-raven/shared/api/order';

interface UseGetCompleteItemListOptions {
  onSuccess?: (
    response: GetCompleteItemListResponse,
    variables: GetCompleteItemListPayload
  ) => void | Promise<void>;
  onError?: (error: Error) => void;
}

export const useGetCompleteItemList = (
  options?: UseGetCompleteItemListOptions
) => {
  const mutation = useMutation({
    mutationFn: getCompleteItemList,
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
