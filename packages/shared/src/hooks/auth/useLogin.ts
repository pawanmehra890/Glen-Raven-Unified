import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { loginSchema, webLoginSchema, type LoginFormData } from '../../schemas';
// import { loginUser } from '../../api/auth'; // TODO: Uncomment when API is ready
import type { AuthResponse, UserRole } from '../../types';
import { useAuthStore } from '../../stores';

// Mock users for development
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

// Hardcoded mock login for development
const mockLogin = async (data: LoginFormData): Promise<AuthResponse> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  // Find user by email
  const user = mockUsers.find(u => u.email === data.email);

  // If user not found, throw error
  if (!user) {
    throw new Error('Invalid email or password');
  }

  // Accept any password for mock login
  // Mock successful response
  return {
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
      setAuth(response); // Store auth data in Zustand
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
