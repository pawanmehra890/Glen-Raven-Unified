import { Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface AddToCartButtonProps {
  onClick: (e?: React.MouseEvent) => void;
  isLoading?: boolean;
  disabled?: boolean;
  className?: string;
  loadingText?: string;
  children?: React.ReactNode;
}

export const AddToCartButton = ({
  onClick,
  isLoading = false,
  disabled = false,
  className = '',
  loadingText = 'Adding to Cart...',
  children = 'Add to Cart',
}: AddToCartButtonProps) => {
  return (
    <Button
      onClick={onClick}
      disabled={disabled || isLoading}
      className={`bg-primary text-white hover:bg-primary/90 ${className}`}
    >
      {isLoading ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          {loadingText}
        </>
      ) : (
        children
      )}
    </Button>
  );
};
