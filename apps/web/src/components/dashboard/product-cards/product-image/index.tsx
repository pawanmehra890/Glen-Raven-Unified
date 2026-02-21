import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import fallbackProductImage from '@/assets/images/favicon.png';

export type ProductImageProps = {
  /** Image URL. When empty or failed to load, favicon fallback is shown (smaller, centered). */
  src: string | undefined;
  alt: string;
  /** Wrapper div class (size, border, etc.). Default: w-28 h-27 rounded-lg overflow-hidden bg-background-muted shrink-0 border border-border flex items-center justify-center */
  containerClassName?: string;
  /** Extra class for the img (applied in addition to object-cover/contain). */
  imgClassName?: string;
};

const DEFAULT_CONTAINER_CLASS =
  'w-28 h-27 rounded-lg overflow-hidden bg-background-muted shrink-0 border border-border flex items-center justify-center';

const ProductImage: React.FC<ProductImageProps> = ({
  src,
  alt,
  containerClassName,
  imgClassName,
}) => {
  const [imageError, setImageError] = useState(false);
  const effectiveSrc = src || fallbackProductImage;
  const showFallback = !src || imageError;

  useEffect(() => {
    setImageError(false);
  }, [src]);

  return (
    <div className={containerClassName ?? DEFAULT_CONTAINER_CLASS}>
      <img
        src={effectiveSrc}
        alt={alt}
        className={cn(
          'w-full h-full',
          showFallback ? 'object-contain max-w-12 max-h-12' : 'object-cover',
          imgClassName
        )}
        onError={e => {
          setImageError(true);
          e.currentTarget.src = fallbackProductImage;
        }}
      />
    </div>
  );
};

export default ProductImage;
