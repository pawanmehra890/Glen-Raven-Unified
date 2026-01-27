import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { loginSchema, type LoginFormData } from '../schemas';
import { loginUser } from '../api/auth';

interface UseLoginOptions {
  onSuccess?: (data: LoginFormData) => void | Promise<void>;
  onError?: (error: Error) => void;
}

export function useLogin(options?: UseLoginOptions) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
    reset,
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
      agree: false,
    },
  });

  const agreeValue = watch('agree');

  const mutation = useMutation({
    mutationFn: loginUser,
    onSuccess: async (response, variables) => {
      await options?.onSuccess?.(variables);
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
    errors,
    isSubmitting: mutation.isPending,
    isSuccess: mutation.isSuccess,
    isError: mutation.isError,
    error: mutation.error,
    agreeValue,
    setValue,
    reset,
  };
}
