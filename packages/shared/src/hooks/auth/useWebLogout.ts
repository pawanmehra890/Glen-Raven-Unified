import { useMutation } from '@tanstack/react-query';
import type { WebLogoutPayload, WebLogoutResponse } from '../../types/auth';
import { web_logout } from '../../api/auth';

interface UseWebLogoutOptions {
  onSuccess?: (
    response: WebLogoutResponse,
    variables: WebLogoutPayload
  ) => void | Promise<void>;
  onError?: (error: Error) => void;
}

export const useWebLogout = (options?: UseWebLogoutOptions) => {
  const mutation = useMutation({
    mutationFn: web_logout,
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
