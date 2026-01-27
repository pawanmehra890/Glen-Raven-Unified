import { useRouter } from 'expo-router';
import { useState } from 'react';

export interface LoginFormData {
  email: string;
  password: string;
  rememberMe: boolean;
}

export interface ValidationErrors {
  email?: string;
  password?: string;
}

export const useLoginScreenController = () => {
  const router = useRouter();
  const [formData, setFormData] = useState<LoginFormData>({
    email: '',
    password: '',
    rememberMe: false,
  });
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [loading, setLoading] = useState(false);

  /**
   * Validate email format
   */
  const isValidEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  /**
   * Validate password
   */
  const isValidPassword = (password: string): boolean => {
    return password.length >= 6;
  };

  /**
   * Validate form fields
   */
  const validateForm = (): boolean => {
    const newErrors: ValidationErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!isValidEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.password.trim()) {
      newErrors.password = 'Password is required';
    } else if (!isValidPassword(formData.password)) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /**
   * Handle email change
   */
  const handleEmailChange = (email: string) => {
    setFormData(prev => ({ ...prev, email }));
    if (errors.email) {
      setErrors(prev => ({ ...prev, email: undefined }));
    }
  };

  /**
   * Handle password change
   */
  const handlePasswordChange = (password: string) => {
    setFormData(prev => ({ ...prev, password }));
    if (errors.password) {
      setErrors(prev => ({ ...prev, password: undefined }));
    }
  };

  /**
   * Handle remember me change
   */
  const handleRememberMeChange = (rememberMe: boolean) => {
    setFormData(prev => ({ ...prev, rememberMe }));
  };

  /**
   * Handle login API call
   */
  const handleLogin = async () => {
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    try {
      // TODO: Replace with actual API call
      console.log('Login attempt:', {
        email: formData.email,
        rememberMe: formData.rememberMe,
      });

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Navigate to home on success
      router.replace('/');
    } catch (error) {
      setErrors({
        email: 'Login failed. Please try again.',
      });
      console.error('Login error:', error);
    } finally {
      setLoading(false);
    }
  };

  // Handle forgot password navigation
  const handleForgotPassword = () => {
    // TODO: Navigate to forgot password screen
    console.log('Navigate to forgot password');
  };

  // Handle become customer navigation
  const handleBecomeCustomer = () => {
    // TODO: Navigate to sign up screen
    console.log('Navigate to sign up');
  };

  /**
   * Handle browse as guest
   */
  const handleBrowseAsGuest = () => {
    router.replace('/');
  };

  return {
    formData,
    errors,
    loading,
    handleEmailChange,
    handlePasswordChange,
    handleRememberMeChange,
    handleLogin,
    handleForgotPassword,
    handleBecomeCustomer,
    handleBrowseAsGuest,
  };
};
