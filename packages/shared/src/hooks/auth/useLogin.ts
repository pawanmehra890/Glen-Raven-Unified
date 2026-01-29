import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { loginSchema, webLoginSchema, type LoginFormData } from '../../schemas';
import { loginUser } from '../../api/auth';
import type { AuthResponse } from '../../types';

interface UseLoginOptions {
  onSuccess?: (
    response: AuthResponse,
    variables: LoginFormData
  ) => void | Promise<void>;
  onError?: (error: Error) => void;
  isWeb?: boolean;
}

export function useLogin(options?: UseLoginOptions) {
  const schema = options?.isWeb ? webLoginSchema : loginSchema;

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    watch,
    setValue,
    reset,
  } = useForm<LoginFormData>({
    resolver: zodResolver(schema) as any,
    defaultValues: {
      email: '',
      password: '',
      agree: false,
      rememberMe: false,
    },
  });

  const agreeValue = watch('agree');
  const rememberMeValue = watch('rememberMe');

  const mutation = useMutation({
    mutationFn: loginUser,
    onSuccess: async (response, variables) => {
      await options?.onSuccess?.(response, variables as LoginFormData);
    },
    onError: error => {
      options?.onError?.(error as Error);
    },
  });

  const onSubmit = (data: LoginFormData) => {
    mutation.mutate(data);
  };

  return {
    register,
    handleSubmit: handleSubmit(onSubmit),
    control,
    errors,
    isSubmitting: mutation.isPending,
    isSuccess: mutation.isSuccess,
    isError: mutation.isError,
    error: mutation.error,
    agreeValue,
    rememberMeValue,
    setValue,
    reset,
  };
}
