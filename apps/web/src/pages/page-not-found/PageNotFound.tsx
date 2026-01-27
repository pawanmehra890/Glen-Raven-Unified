import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const PageNotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center">
        <h1 className="text-9xl font-bold text-primary mb-4">404</h1>
        <h2 className="text-3xl font-semibold text-text mb-4">
          Page Not Found
        </h2>
        <p className="text-text-secondary mb-8 max-w-md">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link to="/">
          <Button>
            Go Back Home
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default PageNotFound;
