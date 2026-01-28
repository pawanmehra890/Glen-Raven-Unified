import { lazy } from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import { LazyRoute } from '@/components/LazyRoute';
import AuthLayout from '@/layouts/auth/AuthLayout';

const Home = lazy(() => import('@/pages/dashboard/home'));

// Lazy loaded pages
const Login = lazy(() => import('@/pages/auth/Login'));
const PageNotFound = lazy(() => import('@/pages/page-not-found/PageNotFound'));

export const router = createBrowserRouter([
  {
    path: '/',
    element: <LazyRoute component={Home} />,
  },
  {
    path: '/auth',
    element: <AuthLayout />,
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
