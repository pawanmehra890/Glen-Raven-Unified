import { useMutation } from '@tanstack/react-query';
import type {
  GetFulfillmentOptionsWrapperServicePayload,
  GetFulfillmentOptionsWrapperServiceResponse,
} from '../../types/orders';
import { getFulfillmentOptionsWrapperService } from '@glen-raven/shared/api/order';

interface UseGetFulfillmentOptionsWrapperServiceOptions {
  onSuccess?: (
    response: GetFulfillmentOptionsWrapperServiceResponse,
    variables: GetFulfillmentOptionsWrapperServicePayload
  ) => void | Promise<void>;
  onError?: (error: Error) => void;
}

export const useGetFulfillmentOptionsWrapperService = (
  options?: UseGetFulfillmentOptionsWrapperServiceOptions
) => {
  const mutation = useMutation({
    mutationFn: getFulfillmentOptionsWrapperService,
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
