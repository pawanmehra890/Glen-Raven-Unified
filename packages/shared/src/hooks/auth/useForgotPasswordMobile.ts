import { useMutation } from '@tanstack/react-query';

import { forgotPasswordMobile } from '../../api/auth';
import {
  forgotPasswordMobileSchema,
  type ForgotPasswordMobileFormData,
} from '../../schemas';
import type { ForgotPasswordMobileResponse } from '../../types';
import { useAuthStore } from '../../stores';
import { useFetchEnvTokens } from '../environment';

interface UseForgotPasswordMobileOptions {
  onSuccess?: (
    response: ForgotPasswordMobileResponse,
    variables: ForgotPasswordMobileFormData
  ) => void | Promise<void>;
  onError?: (error: Error) => void;
}

export function useForgotPasswordMobile(
  options?: UseForgotPasswordMobileOptions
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
    mutationFn: (data: ForgotPasswordMobileFormData) =>
      forgotPasswordMobile({
        resetPassword: 'true',
        challengeAnswer: '-',
        logonId: data.logonId,
      }),

    onSuccess: async (response, variables) => {
      await options?.onSuccess?.(response, variables);
    },
    onError: error => options?.onError?.(error as Error),
  });

  const requestOtp = (logonId: string) => {
    const parsed = forgotPasswordMobileSchema.safeParse({ logonId });

    if (!parsed.success) {
      const msg =
        parsed.error.issues?.[0]?.message || 'Please enter a valid email';
      options?.onError?.(new Error(msg));
      return;
    }

    fetchEnvToken(undefined, {
      onSuccess: () => mutation.mutate(parsed.data),
      onError: error => options?.onError?.(error as Error),
    });
  };

  return {
    requestOtp,
    isSubmitting: mutation.isPending || isFetchingToken,
    isSuccess: mutation.isSuccess,
    isError: mutation.isError,
    error: mutation.error,
    data: mutation.data,
  };
}
