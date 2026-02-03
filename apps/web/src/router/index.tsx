import { lazy } from 'react';
import { createBrowserRouter, Navigate } from 'react-router';

// lazy route
import LazyRoute from '@/components/lazy-route';

// layouts
import AuthLayout from '@/layouts/auth';
import DashboardLayout from '@/layouts/dashboard';

// protected route
import ProtectedRoute from '@/components/protected-route';

// error boundary
import ErrorBoundary from '@/components/error-boundary';

// lazy loaded pages
const Home = lazy(() => import('@/pages/dashboard/home'));
const Login = lazy(() => import('@/pages/auth/login'));
const PageNotFound = lazy(() => import('@/pages/page-not-found'));

const Icons = lazy(() => import('@/pages/dashboard/icons'));

export const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <ProtectedRoute>
        <DashboardLayout />
      </ProtectedRoute>
    ),
    errorElement: <ErrorBoundary />,
    children: [
      {
        index: true,
        element: <LazyRoute component={Home} />,
      },
      {
        path: 'icons',
        element: <LazyRoute component={Icons} />,
      },
      // add more dashboard routes here
    ],
  },

  {
    path: '/auth',
    element: <AuthLayout />,
    errorElement: <ErrorBoundary />,
    children: [
      {
        index: true,
        element: <Navigate to="/auth/login" replace />,
      },
      {
        path: 'login',
        element: <LazyRoute component={Login} />,
      },
    ],
  },
  {
    path: '*',
    element: <LazyRoute component={PageNotFound} />,
  },
]);
