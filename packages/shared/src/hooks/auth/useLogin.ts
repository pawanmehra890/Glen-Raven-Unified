import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { loginSchema, webLoginSchema, type LoginFormData } from '../../schemas';
// import { loginUser } from '../../api/auth'; // TODO: Uncomment when API is ready
import type { AuthResponse } from '../../types';
import { useAuthStore } from '../../stores';

// Hardcoded mock login for development
const mockLogin = async (data: LoginFormData): Promise<AuthResponse> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  // Mock successful response
  return {
    user: {
      id: '1',
      email: data.email,
      firstName: 'John',
      lastName: 'Doe',
      role: 'user',
      avatar: undefined,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    accessToken: 'mock-access-token-123',
    refreshToken: 'mock-refresh-token-456',
    expiresAt: Date.now() + 3600000, // 1 hour from now
  };
};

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
  const setAuth = useAuthStore(state => state.setAuth);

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
    mutationFn: mockLogin, // TODO: Replace with loginUser when API is ready
    // mutationFn: loginUser,
    onSuccess: async (response, variables) => {
      // Store auth data in Zustand
      setAuth(response);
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
