import { useMutation } from '@tanstack/react-query';
import type {
  GetCompleteCustomerListPayload,
  GetCompleteCustomerListResponse,
} from '../../types/orders';
import { getCompleteCustomerList } from '@glen-raven/shared/api/order';

interface UseGetCompleteCustomerListOptions {
  onSuccess?: (
    response: GetCompleteCustomerListResponse,
    variables: GetCompleteCustomerListPayload
  ) => void | Promise<void>;
  onError?: (error: Error) => void;
}

export const useGetCompleteCustomerList = (
  options?: UseGetCompleteCustomerListOptions
) => {
  const mutation = useMutation({
    mutationFn: getCompleteCustomerList,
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
