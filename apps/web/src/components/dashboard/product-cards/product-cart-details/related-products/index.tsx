import { cn } from '@/lib/utils';
import Badge from '@/components/badge/badge';
import type { BadgeVariant } from '@/components/badge/badge';
import { QuantityAndActions } from '..';
import Divider from '@/components/divider';

// ---- Types (only type exported for page data) ----
type RelatedProductBadgeItem = {
  label: string;
  variant?: 'success' | 'discount';
};

export type RelatedProductItem = {
  id: string;
  badges: RelatedProductBadgeItem[];
  imageUrl: string;
  title: string;
  color: string;
  itemNumber: string;
  standardPackSize: string;
  discountLabel?: string;
  originalPrice: string;
  currentPriceRange: string;
  unitLabel?: string;
};

// ---- 1. Badges: use shared Badge component ----
const getBadgeVariant = (v?: string): BadgeVariant => {
  if (v === 'success') return 'allowed';
  if (v === 'discount') return 'error';
  return 'default';
};

const RelatedProductBadges = ({
  badges,
  className,
}: {
  badges: RelatedProductBadgeItem[];
  className?: string;
}) => {
  if (!badges?.length) return null;
  return (
    <div className={cn('flex flex-wrap gap-2', className)}>
      {badges.map((b, i) => (
        <Badge
          key={i}
          title={b.label}
          variant={getBadgeVariant(b.variant)}
          className="rounded-full font-regular"
        />
      ))}
    </div>
  );
};

// ---- 2. Image + Title + Item info ----
const RelatedProductImageTitle = ({
  imageUrl,
  title,
  color,
  itemNumber,
  standardPackSize,
  className,
}: {
  imageUrl: string;
  title: string;
  color: string;
  itemNumber: string;
  standardPackSize: string;
  className?: string;
}) => (
  <div className={cn('flex gap-3 mt-[7px]', className)}>
    <div className="w-[82px] h-[82px] rounded-lg overflow-hidden bg-background-muted flex-shrink-0">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={imageUrl} alt="" className="w-full h-full object-cover" />
    </div>
    <div className="min-w-0">
      <h3 className="text-sm font-bold text-foreground-default leading-tight">
        {title}
      </h3>
      <ul className="mt-1 text-[13px] text-muted-text space-y-0.5">
        <li>Color: {color}</li>
        <li>Item # {itemNumber}</li>
        <li>{standardPackSize}</li>
      </ul>
    </div>
  </div>
);

// ---- 3. Pricing ----
const RelatedProductPricing = ({
  discountLabel,
  originalPrice,
  currentPriceRange,
  unitLabel = 'Yard',
  className,
}: {
  discountLabel?: string;
  originalPrice: string;
  currentPriceRange: string;
  unitLabel?: string;
  className?: string;
}) => (
  <div className={cn('flex flex-col gap-1 items-end', className)}>
    <div className="flex flex-wrap flex-col items-center justify-end">
      {discountLabel && (
        <span className="inline-flex items-center rounded-md  px-2.5 py-1 text-[11px] font-medium text-[#15803D]">
          {discountLabel}
        </span>
      )}
      {originalPrice && (
        <span className="text-[13px] text-red-600 line-through">
          {originalPrice}
        </span>
      )}
    </div>
    <div className="text-right">
      <span className="text-[14px] font-semibold text-foreground-default">
        {currentPriceRange}
      </span>
      <span className="text-[13px] text-foreground-default ml-1">
        /{unitLabel}
      </span>
    </div>
  </div>
);

// ---- 4. Card: uses QuantityAndActions from product-cart-details ----
const RelatedProductCard = ({
  item,
}: {
  item: RelatedProductItem;
}) => (
  <div className="flex flex-wrap items-start justify-between gap-4 py-4 border-b border-border last:border-b-0">
    <div className="flex-1 min-w-0">
      <RelatedProductBadges badges={item.badges} className="mb-2" />
      <RelatedProductImageTitle
        imageUrl={item.imageUrl}
        title={item.title}
        color={item.color}
        itemNumber={item.itemNumber}
        standardPackSize={item.standardPackSize}
      />
    </div>
    <div className="flex flex-col items-end gap-3">
      <RelatedProductPricing
        discountLabel={item.discountLabel}
        originalPrice={item.originalPrice}
        currentPriceRange={item.currentPriceRange}
        unitLabel={item.unitLabel}
      />
      <QuantityAndActions unitLabel={item.unitLabel} />
    </div>
  </div>
);

// ---- 5. List (default export only) ----
const RelatedProducts = ({
  items,
  title = 'Related Products',
  className,
}: {
  items: RelatedProductItem[];
  title?: string;
  className?: string;
}) => {
  if (!items?.length) return null;
  return (
    <div className={cn(className)}>
      <h2 className="text-base font-semibold text-foreground-default mb-3">
        {title}
      </h2>
      <div className="">
        {items.map(item => (
          <RelatedProductCard key={item.id} item={item} />
        ))}
        <Divider/>
      </div>
    </div>
  );
};

export default RelatedProducts;
