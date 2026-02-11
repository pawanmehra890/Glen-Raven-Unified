import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { loginSchema, webLoginSchema, type LoginFormData } from '../../schemas';
import { login } from '../../api/auth';
import type { LoginResponse, UserRole } from '../../types';
import { useAuthStore } from '../../stores';

// Mock login function for testing purposes
const mockLogin = async (data: LoginFormData): Promise<LoginResponse> => {
  await new Promise(resolve => setTimeout(resolve, 1000));

  // Mock data for testing - accepts any LoginID for demo purposes
  const mockUser = {
    id: '1',
    email: data.LoginID,
    firstName: 'Demo',
    lastName: 'User',
    role: 'call-center' as UserRole,
  };

  return {
    user: {
      id: mockUser.id,
      email: mockUser.email,
      firstName: mockUser.firstName,
      lastName: mockUser.lastName,
      role: mockUser.role,
      avatar: undefined,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    accessToken: `mock-access-token-${mockUser.id}`,
    refreshToken: `mock-refresh-token-${mockUser.id}`,
    expiresAt: Date.now() + 3600000, // 1 hour from now
  };
};

interface UseLoginOptions {
  onSuccess?: (
    response: LoginResponse,
    variables: LoginFormData
  ) => void | Promise<void>;
  onError?: (error: Error) => void;
  isWeb?: boolean;
  useMock?: boolean; // Option to use mock data for testing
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
      LoginID: '',
      Password: '',
      agree: false,
      rememberMe: false,
    },
  });

  const agreeValue = watch('agree');
  const rememberMeValue = watch('rememberMe');

  // Use real API by default, or mock if specified
  const loginFunction = options?.useMock ? mockLogin : login;

  const mutation = useMutation({
    mutationFn: loginFunction,

    onSuccess: async (response, variables) => {
      console.log('Login successful:', response);
      setAuth(response);
      await options?.onSuccess?.(response, variables as LoginFormData);
    },
    onError: error => {
      console.error('Login error:', error);
      options?.onError?.(error as Error);
    },
  });

  const onSubmit = (data: LoginFormData) => {
    console.log('Submitting login with:', { LoginID: data.LoginID });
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
