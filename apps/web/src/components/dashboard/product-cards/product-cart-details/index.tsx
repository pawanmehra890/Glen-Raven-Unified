import React, {
  useState,
  useEffect,
  forwardRef,
  useImperativeHandle,
} from 'react';
import { Input } from '@/components/ui/input';
import Divider from '@/components/divider';
import { PlusIcon } from '@/assets/icons';
import { cn } from '@/lib/utils';
import { AddToCartButton } from '@/components/dashboard/buttons/add-to-cart-button';
import {
  formatQuantityUS,
  validateQuantity,
  MIN_VALID_QUANTITY,
} from '@glen-raven/shared';

type PriceTier = {
  range: string;
  price: string;
};

type SidemarkItem = {
  label: string;
  icon?: React.ReactNode;
};

export type OrderProductDetailProps = {
  title: string;
  /** SKU or product ID shown below title (e.g. 87002-0006) */
  sku?: string;
  description: string;
  sidemarks?: SidemarkItem[];
  mainImage: string;
  thumbnails: string[];
  priceTiers: PriceTier[];
  discountLabel?: string;
  originalPriceRange?: string;
  currentPriceRange: string;
  unitLabel?: string;
  actionChips?: string[];
  /** Optional handler for primary "Add to Cart" action */
  onAddToCart?: (quantity: string) => void;
  /** Loading state for Add to Cart button */
  isAddingToCart?: boolean;
};

const ImageGallery: React.FC<{
  mainImage: string;
  thumbnails: string[];
}> = ({ mainImage, thumbnails }) => {
  const [active, setActive] = useState(mainImage);

  return (
    <div className="flex flex-col gap-3">
      <div className="w-[260px] h-[200px] rounded-[16px] overflow-hidden bg-background-muted">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={active} alt="" className="w-full h-full object-cover" />
      </div>
      <div className="flex gap-2">
        {thumbnails.map(src => (
          <button
            key={src}
            type="button"
            onClick={() => setActive(src)}
            className={cn(
              'w-[52px] h-[52px] rounded-[10px] overflow-hidden border',
              active === src
                ? 'border-tertiary ring-2 ring-tertiary/30'
                : 'border-input-border'
            )}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt="" className="w-full h-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
};

const PriceTierTable: React.FC<{ tiers: PriceTier[] }> = ({ tiers }) => (
  <div className="rounded-[12px]  p-0 overflow-hidden min-w-[245px]">
    <div className="flex justify-between items-center py-2.5 px-3 text-[13px] font-bold text-muted-text">
      <span className="text-muted-text">Quantity</span>
      <span className="text-muted-text">Price</span>
    </div>

    {tiers.map((tier, i) => (
      <>
        <div className="flex justify-between items-center py-2.5 px-3 text-[13px] text-muted-text">
          <span>{tier.range}</span>
          <span>{tier.price}</span>
        </div>
        {i < tiers.length - 1 && <Divider />}
      </>
    ))}
  </div>
);

type PriceDisplayProps = {
  discountLabel?: string;
  originalPriceRange?: string;
  currentPriceRange: string;
  unitLabel?: string;
};

const PriceDisplay: React.FC<PriceDisplayProps> = ({
  discountLabel,
  originalPriceRange,
  currentPriceRange,
  unitLabel = 'Yard',
}) => (
  <div className="mt-4 flex flex-col gap-1  items-end">
    <div className="flex flex-wrap items-center gap-2">
      {discountLabel && (
        <span className="inline-flex items-center rounded-md bg-[#22C55E1A] px-2.5 py-1 text-[11px] font-medium text-[#15803D]">
          {discountLabel}
        </span>
      )}
      {originalPriceRange && (
        <span className="text-[13px] text-red-600 line-through">
          {originalPriceRange} /{unitLabel}
        </span>
      )}
    </div>
    <div className="text-left sm:text-right">
      <span className="text-[18px] font-bold text-foreground-default">
        {currentPriceRange}
      </span>
      <span className="text-[13px] text-foreground-default ml-1">
        /{unitLabel}
      </span>
    </div>
  </div>
);

export type QuantityAndActionsRef = { getValue: () => string };

const QuantityAndActions = forwardRef<
  QuantityAndActionsRef,
  {
    unitLabel?: string;
    showButton?: boolean;
    onAddToCart?: (quantity: string) => void;
    /** Called when user tabs out of quantity field (valid quantity only) */
    onQtyBlur?: (quantity: string) => void;
    isLoading?: boolean;
    value?: string; // Initial/default quantity value
    /** When true, quantity input is disabled (e.g. until user clicks Edit) */
    disabled?: boolean;
    /** When provided, validation errors are reported here (e.g. alert) instead of showing inline */
    onValidationError?: (message: string) => void;
  }
>(function QuantityAndActions(
  {
    unitLabel = 'Yard',
    showButton = true,
    onAddToCart,
    onQtyBlur,
    isLoading = false,
    value,
    disabled = false,
    onValidationError,
  },
  ref
) {
  const [qty, setQty] = useState(() => formatQuantityUS(value ?? '1'));
  const [error, setError] = useState<string | null>(null);

  useImperativeHandle(ref, () => ({ getValue: () => qty }), [qty]);

  // Update qty when value prop changes (for cart items), in US format
  useEffect(() => {
    if (value !== undefined) {
      setQty(formatQuantityUS(value));
    }
  }, [value]);

  const handleAddToCartClick = () => {
    const result = validateQuantity(qty);
    if (!result.valid) {
      if (onValidationError) {
        onValidationError(result.message);
      } else {
        setError(result.message);
      }
      return;
    }
    setError(null);
    onAddToCart?.(result.value);
  };

  const handleQtyBlur = () => {
    const num = parseFloat(qty);
    if (!Number.isNaN(num) && num >= 0) {
      const formatted = formatQuantityUS(num);
      setQty(formatted);
      if (num >= MIN_VALID_QUANTITY) {
        onQtyBlur?.(formatted);
      }
    }
  };

  return (
    <div className="flex items-center gap-3">
      <span className="text-[13px] text-muted-text">Qty</span>
      <div
        className="flex rounded-md border border-[#A1A1A13B]/23 overflow-hidden bg-background"
        onClick={e => e.stopPropagation()}
      >
        <Input
          type="number"
          min={MIN_VALID_QUANTITY}
          step={0.1}
          value={qty}
          disabled={disabled}
          onChange={e => {
            e.stopPropagation();
            setQty(e.target.value);
            setError(null);
          }}
          onBlur={handleQtyBlur}
          onClick={e => e.stopPropagation()}
          onFocus={e => e.stopPropagation()}
          onMouseDown={e => e.stopPropagation()}
          className={cn(
            'w-[80px] h-9 rounded-none border-0  rounded-l-md',
            error && 'border-red-500'
          )}
        />
        <div
          className="h-9 min-w-[44px] font-regular text-center  flex justify-center items-center bg-[#E4E4E7] text-[13px] text-foreground-default rounded-r-md border-l border-input-border"
          aria-hidden
        >
          {unitLabel}
        </div>
      </div>
      {error && !onValidationError && (
        <span className="text-[11px] text-red-600">{error}</span>
      )}
      {showButton && (
        <AddToCartButton
          onClick={e => {
            e?.stopPropagation();
            handleAddToCartClick();
          }}
          isLoading={isLoading}
          className="rounded-md h-[36px] bg-tertiary hover:bg-tertiary/90 text-white"
          loadingText="Adding..."
        >
          Add to Cart
          <PlusIcon className="w-4 h-4 ml-1" />
        </AddToCartButton>
      )}
    </div>
  );
});

const SidemarkList: React.FC<{ sidemarks: SidemarkItem[] }> = ({
  sidemarks,
}) => {
  if (!sidemarks || sidemarks.length === 0) return null;

  return (
    <div className="mt-2 flex flex-wrap items-center text-[13px] text-[#71717A]">
      {sidemarks.map((sidemark, index) => (
        <div
          key={index}
          className={cn(
            'flex items-center gap-1',
            index < sidemarks.length - 1 &&
              'pr-2 mr-2 border-r border-[#E4E4E7]'
          )}
        >
          <span className="font-normal">{sidemark.label}</span>
          {sidemark.icon && (
            <div className="w-[20px] h-[20px] bg-[#0093B626] rounded-[4px] flex items-center justify-center">
              <span className="flex items-center">{sidemark.icon}</span>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

const DESCRIPTION_TRUNCATE_LENGTH = 100;

const OrderProductDetail: React.FC<OrderProductDetailProps> = ({
  title,
  sku,
  description,
  sidemarks,
  mainImage,
  thumbnails,
  priceTiers,
  discountLabel,
  originalPriceRange,
  currentPriceRange,
  unitLabel = 'Yard',
  onAddToCart,
  isAddingToCart = false,
}) => {
  const [showFullDescription, setShowFullDescription] = useState(false);
  const isLong = description.length > DESCRIPTION_TRUNCATE_LENGTH;
  const displayDescription =
    isLong && !showFullDescription
      ? `${description.slice(0, DESCRIPTION_TRUNCATE_LENGTH).trim()}…`
      : description;

  return (
    <div className="flex flex-col lg:flex-row gap-6 py-2 ">
      <ImageGallery mainImage={mainImage} thumbnails={thumbnails} />

      <div className="flex-1 flex flex-col gap-4">
        <div>
          <h2 className="text-[20px] font-bold text-foreground-default leading-tight">
            {title}
          </h2>
          {sku && (
            <p className="text-[14px] font-semibold text-foreground-default mt-1">
              {sku}
            </p>
          )}
          <p className="text-[13px] text-foreground-default leading-relaxed mt-2">
            {displayDescription}
            {isLong && (
              <>
                {' '}
                <button
                  type="button"
                  className="text-black text-[13px] font-medium hover:underline"
                  onClick={() => setShowFullDescription(v => !v)}
                >
                  {showFullDescription ? 'read less' : '...read more'}
                </button>
              </>
            )}
          </p>
          {sidemarks && sidemarks.length > 0 && (
            <SidemarkList sidemarks={sidemarks} />
          )}
        </div>
        <div className="flex justify-between items-end">
          <div className="">
            <PriceTierTable tiers={priceTiers} />
          </div>
          <div className="mt-[20px]">
            <PriceDisplay
              discountLabel={discountLabel}
              originalPriceRange={originalPriceRange}
              currentPriceRange={currentPriceRange}
              unitLabel={unitLabel}
            />

            <div className="mt-[20px]">
              <QuantityAndActions
                unitLabel={unitLabel}
                onAddToCart={onAddToCart}
                isLoading={isAddingToCart}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export { OrderProductDetail as default, SidemarkList, QuantityAndActions };
