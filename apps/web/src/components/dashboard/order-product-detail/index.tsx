import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import Divider from '@/components/divider';
import { PlusIcon } from '@/assets/icons';
import { cn } from '@/lib/utils';

type PriceTier = {
  range: string;
  price: string;
};

type OrderProductDetailProps = {
  title: string;
  /** SKU or product ID shown below title (e.g. 87002-0006) */
  sku?: string;
  description: string;
  sidemarks?: string[];
  mainImage: string;
  thumbnails: string[];
  priceTiers: PriceTier[];
  discountLabel?: string;
  originalPriceRange?: string;
  currentPriceRange: string;
  unitLabel?: string;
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
        <img
          src={active}
          alt=""
          className="w-full h-full object-cover"
        />
      </div>
      <div className="flex gap-2">
        {thumbnails.map((src) => (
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
  <div className="rounded-[12px] border border-input-border p-0 overflow-hidden">
    <div className="flex justify-between items-center py-2.5 px-3 text-[13px] font-bold text-foreground-default">
      <span>Quantity</span>
      <span>Price</span>
    </div>
    {tiers.map((tier, i) => (
      <>
        <div className="flex justify-between items-center py-2.5 px-3 text-[13px] text-foreground-default">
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
  <div className="mt-4 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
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

const QuantityAndActions: React.FC<{ unitLabel?: string }> = ({
  unitLabel = 'Yard',
}) => {
  const [qty, setQty] = useState('1.2');

  return (
    <div className="flex items-center gap-3">
      <span className="text-[13px] text-foreground-default">Qty</span>
      <div className="flex rounded-md border border-input-border overflow-hidden bg-background">
        <Input
          type="number"
          min={0}
          step={0.1}
          value={qty}
          onChange={(e) => setQty(e.target.value)}
          className={cn(
            'w-[80px] h-9 rounded-none border-0 border-r border-input-border rounded-l-md'
          )}
        />
        <div
          className="h-9 min-w-[72px] px-3 flex items-center bg-background-muted text-[13px] text-foreground-default rounded-r-md border-l border-input-border"
          aria-hidden
        >
          {unitLabel}
        </div>
      </div>
      <Button variant="tertiary" size="sm" className="rounded-md">
        Add to Cart
        <PlusIcon className="w-4 h-4" />
      </Button>
    </div>
  );
};

const SidemarkList: React.FC<{ sidemarks: string[] }> = ({
  sidemarks,
}) => {
  if (!sidemarks || sidemarks.length === 0) return null;

  return (
    <div className="mt-2 text-[13px] text-foreground-default flex items-center gap-2">
      <span className="font-normal">Sidemark</span>
      <div className="flex flex-wrap gap-1.5">
        {sidemarks.map((mark) => (
          <span
            key={mark}
            className="inline-flex items-center justify-center rounded-md border border-tertiary/60 bg-tertiary/10 px-2.5 py-1 text-[12px] font-medium text-tertiary"
          >
            {mark.length <= 2 ? mark : mark.charAt(0).toUpperCase()}
          </span>
        ))}
      </div>
    </div>
  );
};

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
}) => {
  return (
    <div className="flex flex-col lg:flex-row gap-6 bg-white rounded-[16px] p-6 shadow-sm border border-[#E0E0E0]/50">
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
            {description}{' '}
            <button
              type="button"
              className="text-tertiary text-[13px] font-medium hover:underline"
            >
              ...read more
            </button>
          </p>
          {sidemarks && sidemarks.length > 0 && (
            <SidemarkList sidemarks={sidemarks} />
          )}
        </div>

        <PriceTierTable tiers={priceTiers} />

        <PriceDisplay
          discountLabel={discountLabel}
          originalPriceRange={originalPriceRange}
          currentPriceRange={currentPriceRange}
          unitLabel={unitLabel}
        />

        <QuantityAndActions unitLabel={unitLabel} />
      </div>
    </div>
  );
};

export { OrderProductDetail as default, SidemarkList, type OrderProductDetailProps };
