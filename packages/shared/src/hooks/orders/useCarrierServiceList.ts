import { useMutation } from '@tanstack/react-query';
import type {
  CarrierServiceListPayload,
  CarrierServiceListResponse,
} from '../../types/orders';
import { getCarrierServiceList } from '@glen-raven/shared/api/order';

interface UseCarrierServiceListOptions {
  onSuccess?: (
    response: CarrierServiceListResponse,
    variables: CarrierServiceListPayload
  ) => void | Promise<void>;
  onError?: (error: Error) => void;
}

export const useCarrierServiceList = (
  options?: UseCarrierServiceListOptions
) => {
  const mutation = useMutation({
    mutationFn: getCarrierServiceList,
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
