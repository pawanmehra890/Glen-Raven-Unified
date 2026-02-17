import { useMutation } from '@tanstack/react-query';
import type { LogoutRequest, LogoutResponse } from '../../types/auth';
import { mob_logout, mob_logout_guest } from '../../api/auth';

export interface UseMobileLogoutPayload extends LogoutRequest {
  isGuest: boolean;
}

interface UseMobileLogoutOptions {
  onSuccess?: (
    response: LogoutResponse,
    variables: UseMobileLogoutPayload
  ) => void | Promise<void>;
  onError?: (error: Error) => void;
}

export const useMobileLogout = (options?: UseMobileLogoutOptions) => {
  const mutation = useMutation({
    mutationFn: async (payload: UseMobileLogoutPayload) => {
      const { isGuest, WCTrustedToken } = payload;
      return isGuest
        ? mob_logout_guest({ WCTrustedToken })
        : mob_logout({ WCTrustedToken });
    },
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
