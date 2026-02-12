import { useMutation } from '@tanstack/react-query';
import type { LogoutPayload, LogoutResponse } from '@glen-raven/shared/types';
import { logout } from '@glen-raven/shared/api';

interface UseLogoutOptions {
  onSuccess?: (
    response: LogoutResponse,
    variables: LogoutPayload
  ) => void | Promise<void>;
  onError?: (error: Error) => void;
}

export const useLogout = (options?: UseLogoutOptions) => {
  const mutation = useMutation({
    mutationFn: logout,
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
