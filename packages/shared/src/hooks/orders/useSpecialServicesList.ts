import { useMutation } from '@tanstack/react-query';
import type {
  SpecialServicesListPayload,
  SpecialServicesListResponse,
} from '../../types/orders';
import { getSpecialServicesList } from '@glen-raven/shared/api/order';

interface UseSpecialServicesListOptions {
  onSuccess?: (
    response: SpecialServicesListResponse,
    variables: SpecialServicesListPayload
  ) => void | Promise<void>;
  onError?: (error: Error) => void;
}

export const useSpecialServicesList = (
  options?: UseSpecialServicesListOptions
) => {
  const mutation = useMutation({
    mutationFn: getSpecialServicesList,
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
