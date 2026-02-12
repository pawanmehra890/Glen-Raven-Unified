import { useMutation } from '@tanstack/react-query';
import type { EnvTokenResponse } from '@glen-raven/shared/types';
import { fetchEnvTokens } from '@glen-raven/shared/api';

interface UseFetchEnvTokensOptions {
  onSuccess?: (response: EnvTokenResponse) => void | Promise<void>;
  onError?: (error: Error) => void;
}

export const useFetchEnvTokens = (options?: UseFetchEnvTokensOptions) => {
  const mutation = useMutation({
    mutationFn: () => fetchEnvTokens(),
    onSuccess: async (response: EnvTokenResponse) => {
      await options?.onSuccess?.(response);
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
