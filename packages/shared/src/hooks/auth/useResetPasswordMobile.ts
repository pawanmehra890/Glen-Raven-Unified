import { useMutation } from '@tanstack/react-query';
import { resetPasswordMobile } from '../../api/auth';
import type {
  ResetPasswordMobilePayload,
  ResetPasswordMobileResponse,
} from '../../types/auth';
import { useAuthStore } from '../../stores';
import { useFetchEnvTokens } from '../environment';

interface UseResetPasswordMobileOptions {
  onSuccess?: (
    response: ResetPasswordMobileResponse,
    variables: ResetPasswordMobilePayload
  ) => void | Promise<void>;
  onError?: (error: Error) => void;
}

export function useResetPasswordMobile(
  options?: UseResetPasswordMobileOptions
) {
  const setEnvToken = useAuthStore(state => state.setEnvToken);

  const { mutate: fetchEnvToken, isSubmitting: isFetchingToken } =
    useFetchEnvTokens({
      onSuccess: envTokenResponse => {
        setEnvToken(envTokenResponse);
      },
      onError: error => {
        console.error('Failed to fetch environment token:', error);
      },
    });

  const mutation = useMutation({
    mutationFn: (payload: ResetPasswordMobilePayload) =>
      resetPasswordMobile(payload),

    onSuccess: async (response, variables) => {
      await options?.onSuccess?.(response, variables);
    },
    onError: error => options?.onError?.(error as Error),
  });

  // Same "env-token first, then call API" flow as login
  const submit = (payload: ResetPasswordMobilePayload) => {
    fetchEnvToken(undefined, {
      onSuccess: () => mutation.mutate(payload),
      onError: error => options?.onError?.(error as Error),
    });
  };

  return {
    submit, // ✅ controller will call this
    isSubmitting: mutation.isPending || isFetchingToken,
    isSuccess: mutation.isSuccess,
    isError: mutation.isError,
    error: mutation.error,
    data: mutation.data,
  };
}
