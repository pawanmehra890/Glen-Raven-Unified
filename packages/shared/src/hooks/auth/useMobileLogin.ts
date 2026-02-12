import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { mobileLoginSchema, type MobileLoginFormData } from '../../schemas';
import { mob_login } from '../../api/auth';
import type { LoginResponse, MobileLoginResponse } from '../../types';
import { useAuthStore } from '../../stores';
import { useFetchEnvTokens } from '../environment';

/** Map MobileLoginResponse to LoginResponse for auth store */
function toLoginResponse(data: MobileLoginResponse): LoginResponse {
  return {
    user: {
      id: data.userId,
      email: '',
      firstName: '',
      lastName: '',
      role: 'call-center',
      avatar: undefined,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    accessToken: data.WCToken,
    refreshToken: data.WCTrustedToken ?? '',
    expiresAt: Date.now() + 3600000,
  };
}

interface UseMobileLoginOptions {
  onSuccess?: (
    response: LoginResponse,
    variables: MobileLoginFormData
  ) => void | Promise<void>;
  onError?: (error: Error) => void;
}

export function useMobileLogin(options?: UseMobileLoginOptions) {
  const setAuth = useAuthStore(state => state.setAuth);
  const setEnvToken = useAuthStore(state => state.setEnvToken);

  const {
    handleSubmit,
    control,
    formState: { errors },
    watch,
    setValue,
    reset,
  } = useForm<MobileLoginFormData>({
    resolver: zodResolver(mobileLoginSchema) as any,
    defaultValues: {
      logonId: '',
      logonPassword: '',
      rememberMe: false,
    },
  });

  const rememberMeValue = watch('rememberMe');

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
    mutationFn: (data: MobileLoginFormData) =>
      mob_login({ logonId: data.logonId, logonPassword: data.logonPassword }),

    onSuccess: async (response, variables) => {
      const loginResponse = toLoginResponse(response);
      setAuth(loginResponse);
      await options?.onSuccess?.(loginResponse, variables);
    },
    onError: error => options?.onError?.(error as Error),
  });

  const onSubmit = async (data: MobileLoginFormData) => {
    fetchEnvToken(undefined, {
      onSuccess: () => mutation.mutate(data),
      onError: error => options?.onError?.(error as Error),
    });
  };

  return {
    handleSubmit: handleSubmit(onSubmit),
    control,
    errors,
    isSubmitting: mutation.isPending || isFetchingToken,
    isSuccess: mutation.isSuccess,
    isError: mutation.isError,
    error: mutation.error,
    rememberMeValue,
    setValue,
    reset,
  };
}
