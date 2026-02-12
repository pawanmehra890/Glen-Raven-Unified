import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { loginSchema, webLoginSchema, type LoginFormData } from '../../schemas';
import { login } from '../../api/auth';
import type { LoginResponse } from '../../types';
import { useAuthStore } from '../../stores';
import { useFetchEnvTokens } from '../environment';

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
  const setEnvToken = useAuthStore(state => state.setEnvToken);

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

  // Hook to fetch environment tokens
  const { mutate: fetchEnvToken, isSubmitting: isFetchingToken } =
    useFetchEnvTokens({
      onSuccess: envTokenResponse => {
        console.log('✅ Environment token fetched successfully');
        setEnvToken(envTokenResponse);
      },
      onError: error => {
        console.error('❌ Failed to fetch environment token:', error);
        // Continue with login even if env token fails
      },
    });

  const mutation = useMutation({
    mutationFn: async (data: LoginFormData) => {
      console.log('🟢 Calling login API');
      return login(data);
    },

    onSuccess: async (response, variables) => {
      console.log('✅ Login successful:', response);
      console.log('📦 Storing in Zustand');
      setAuth(response);
      await options?.onSuccess?.(response, variables as LoginFormData);
    },
    onError: error => {
      console.error('❌ Login error:', error);
      options?.onError?.(error as Error);
    },
  });

  const onSubmit = async (data: LoginFormData) => {
    // Step 1: Fetch environment token first
    console.log('📡 Step 1: Fetching environment token...');
    fetchEnvToken(undefined, {
      onSuccess: response => {
        // Step 2: After token is fetched, proceed with login
        console.log('📡 Step 2: Proceeding with login...', response);
        mutation.mutate(data);
      },
      onError: () => {
        // Even if env token fails, proceed with login
        console.log(
          '⚠️ Environment token fetch failed, proceeding with login anyway...'
        );
      },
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
    rememberMeValue,
    setValue,
    reset,
  };
}
