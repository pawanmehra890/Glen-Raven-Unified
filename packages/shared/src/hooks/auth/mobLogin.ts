import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { loginMobileSchema, LoginMobileSchema, type LoginMobileFormData } from '../../schemas';
import { mob_login } from '../../api/auth';
import type { LoginResponse, UserRole } from '../../types';
import { useAuthStore } from '../../stores';

// Mock users for testing
const mockUsers: Array<{
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
}> = [
    {
      id: '1',
      email: 'call-center@acuver.com',
      firstName: 'Call Center',
      lastName: 'User',
      role: 'call-center',
    },
    {
      id: '2',
      email: 'inventory-control@acuver.com',
      firstName: 'Inventory Control',
      lastName: 'User',
      role: 'inventory-control',
    },
    {
      id: '3',
      email: 'planning@acuver.com',
      firstName: 'Planning',
      lastName: 'User',
      role: 'planning',
    },
    {
      id: '4',
      email: 'credit-control@acuver.com',
      firstName: 'Credit Control',
      lastName: 'User',
      role: 'credit-control',
    },
    {
      id: '5',
      email: 'inside-sales@acuver.com',
      firstName: 'Inside Sales',
      lastName: 'User',
      role: 'inside-sales',
    },
    {
      id: '6',
      email: 'it-team@acuver.com',
      firstName: 'IT Team',
      lastName: 'User',
      role: 'it-team',
    },
  ];

// Mock login function for testing purposes (used for mock emails only)
const mockLogin = async (data: LoginMobileFormData): Promise<LoginResponse> => {
  console.log('🔵 Mock Login - Input:', data.logonId);
  await new Promise(resolve => setTimeout(resolve, 1000));

  // Find user by email
  const user = mockUsers.find(u => u.email === data.logonId);

  if (!user) {
    throw new Error('Invalid email');
  }

  console.log('🔵 Mock Login - User Found:', user.firstName);

  const response: LoginResponse = {
    user: {
      id: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      role: user.role,
      avatar: undefined,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    accessToken: `mock-access-token-${user.id}`,
    refreshToken: `mock-refresh-token-${user.id}`,
    expiresAt: Date.now() + 3600000, // 1 hour from now
  };

  return response;
};

interface UseLoginOptions {
  onSuccess?: (
    response: LoginResponse,
    variables: LoginMobileFormData
  ) => void | Promise<void>;
  onError?: (error: Error) => void;
  isWeb?: boolean;
  useMock?: boolean; // Option to use mock data for testing
}

export function mobLogin(options?: UseLoginOptions) {
  const schema = options?.isWeb ? LoginMobileSchema : loginMobileSchema;
  const setAuth = useAuthStore(state => state.setAuth);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    watch,
    setValue,
    reset,
  } = useForm<LoginMobileFormData>({
    resolver: zodResolver(schema) as any,
    defaultValues: {
      logonId: '',
      logonPassword: '',
      agree: false,
      rememberMe: false,
    },
  });

  const agreeValue = watch('agree');
  const rememberMeValue = watch('rememberMe');

  const mutation = useMutation({
    mutationFn: async (data: LoginMobileFormData) => {
      // Check if logonId matches any mock user email
      const isMockUser = mockUsers.some(u => u.email === data.logonId);

      if (isMockUser) {
        console.log(
          'Detected mock user email, using MOCK mob_login (no API call)'
        );
        return mockLogin(data);
      } else {
        console.log('🟢 Detected real user, calling REAL API');
        return mob_login(data);
      }
    },

    onSuccess: async (response, variables) => {
      console.log('✅ Login successful:', response);
      console.log('📦 Storing in Zustand');
      setAuth(response);
      await options?.onSuccess?.(response, variables as LoginMobileFormData);
    },
    onError: error => {
      console.error('❌ Login error:', error);
      options?.onError?.(error as Error);
    },
  });

  const onSubmit = (data: LoginMobileFormData) => {
    console.log('🚀 Submitting mob_login with:', { logonId: data.logonId });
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
