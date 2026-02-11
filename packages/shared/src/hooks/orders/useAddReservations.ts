import { useMutation } from '@tanstack/react-query';
import type {
  AddReservationsPayload,
  AddReservationsResponse,
} from '../../types/orders';
import { addReservations } from '@glen-raven/shared/api/order';

interface UseAddReservationsOptions {
  onSuccess?: (
    response: AddReservationsResponse,
    variables: AddReservationsPayload
  ) => void | Promise<void>;
  onError?: (error: Error) => void;
}

export const useAddReservations = (options?: UseAddReservationsOptions) => {
  const mutation = useMutation({
    mutationFn: addReservations,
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
