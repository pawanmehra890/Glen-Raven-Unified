import { useMutation } from '@tanstack/react-query';
import type {
  FreightTermsListPayload,
  FreightTermsListResponse,
} from '../../types/orders';
import { getFreightTermsList } from '@glen-raven/shared/api/order';

interface UseFreightTermsListOptions {
  onSuccess?: (
    response: FreightTermsListResponse,
    variables: FreightTermsListPayload
  ) => void | Promise<void>;
  onError?: (error: Error) => void;
}

export const useFreightTermsList = (options?: UseFreightTermsListOptions) => {
  const mutation = useMutation({
    mutationFn: getFreightTermsList,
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
