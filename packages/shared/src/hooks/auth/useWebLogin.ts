import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { webLoginSchema, type WebLoginFormData } from '../../schemas';
import { web_login } from '../../api/auth';
import type { LoginResponse, WebLoginPayload } from '../../types';
import { useAuthStore } from '../../stores';
import { useFetchEnvTokens } from '../environment';

const WEB_LOGIN_TIMEOUT_MS = '1800000';

interface UseWebLoginOptions {
  onSuccess?: (
    response: LoginResponse,
    variables: WebLoginFormData
  ) => void | Promise<void>;
  onError?: (error: Error) => void;
}

export function useWebLogin(options?: UseWebLoginOptions) {
  const setAuth = useAuthStore(state => state.setAuth);
  const setEnvToken = useAuthStore(state => state.setEnvToken);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    watch,
    setValue,
    reset,
  } = useForm<WebLoginFormData>({
    resolver: zodResolver(webLoginSchema as any) as any,
    defaultValues: {
      LoginID: '',
      Password: '',
      agree: false,
    },
  });

  const agreeValue = watch('agree');
  const loginId = watch('LoginID');
  const password = watch('Password');
  const isFormValid =
    Boolean(loginId?.trim()) &&
    Boolean(password?.trim()) &&
    agreeValue === true;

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
    mutationFn: (data: WebLoginFormData) => {
      const payload: WebLoginPayload = {
        LoginID: data.LoginID,
        Password: data.Password,
        Timeout: WEB_LOGIN_TIMEOUT_MS,
      };
      return web_login(payload);
    },

    onSuccess: async (response, variables) => {
      setAuth(response);
      await options?.onSuccess?.(response, variables);
    },
    onError: error => {
      options?.onError?.(error as Error);
    },
  });

  const onSubmit = async (data: WebLoginFormData) => {
    fetchEnvToken(undefined, {
      onSuccess: () => mutation.mutate(data),
      onError: error => options?.onError?.(error as Error),
    });
  };

  return {
    register,
    handleSubmit: handleSubmit(onSubmit),
    control,
    errors,
    isSubmitting: mutation.isPending || isFetchingToken,
    isSuccess: mutation.isSuccess,
    isError: mutation.isError,
    error: mutation.error,
    agreeValue,
    isFormValid,
    setValue,
    reset,
  };
}
