import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { mobileLoginSchema, type MobileLoginFormData } from '../../schemas';
import { mob_login } from '../../api/auth';
import type { MobileLoginResponse } from '../../types';

interface UseMobileLoginOptions {
  onSuccess?: (
    response: MobileLoginResponse,
    variables: MobileLoginFormData
  ) => void | Promise<void>;
  onError?: (error: Error) => void;
}

export function useMobileLogin(options?: UseMobileLoginOptions) {
  const {
    handleSubmit,
    control,
    formState: { errors },
    watch,
    setValue,
    reset,
  } = useForm<MobileLoginFormData>({
    resolver: zodResolver(mobileLoginSchema as any) as any,
    defaultValues: {
      logonId: '',
      logonPassword: '',
      rememberMe: false,
    },
  });

  const rememberMeValue = watch('rememberMe');

  const mutation = useMutation({
    mutationFn: (data: MobileLoginFormData) =>
      mob_login({ logonId: data.logonId, logonPassword: data.logonPassword }),

    onSuccess: async (response, variables) => {
      await options?.onSuccess?.(response, variables);
    },
    onError: error => options?.onError?.(error as Error),
  });

  const onSubmit = (data: MobileLoginFormData) => {
    mutation.mutate(data);
  };

  return {
    handleSubmit: handleSubmit(onSubmit),
    control,
    errors,
    isSubmitting: mutation.isPending,
    isSuccess: mutation.isSuccess,
    isError: mutation.isError,
    error: mutation.error,
    rememberMeValue,
    setValue,
    reset,
  };
}
