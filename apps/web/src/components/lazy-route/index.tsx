import { Suspense, type ComponentType } from 'react';
import LoadingSpinner from '@/components/loading-spinner';

interface LazyRouteProps {
  component: ComponentType;
}

const LazyRoute = ({ component: Component }: LazyRouteProps) => {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <Component />
    </Suspense>
  );
};

export default LazyRoute;
