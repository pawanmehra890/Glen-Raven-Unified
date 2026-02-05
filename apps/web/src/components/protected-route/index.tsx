import { Navigate } from 'react-router';
import { useAuthStore } from '@glen-raven/shared';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const isAuthenticated = useAuthStore(state => state.isAuthenticated);

  if (!isAuthenticated) return <Navigate to="/auth/login" replace />;

  return <>{children}</>;
};

export default ProtectedRoute;
