import { Suspense, type ComponentType } from "react";

interface LazyRouteProps {
  component: ComponentType;
}

const LoadingFallback = () => (
  <div className="min-h-screen flex items-center justify-center bg-background">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
  </div>
);

export const LazyRoute = ({ component: Component }: LazyRouteProps) => {
  return (
    <Suspense fallback={<LoadingFallback />}>
      <Component />
    </Suspense>
  );
};
