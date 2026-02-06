import React from 'react';
import { Button } from '@/components/ui/button';
import Divider from '@/components/divider';
import { PlusIcon, SecureIcon } from '@/assets/icons';

export type DiscountedRemnantItem = {
  productName: string;
  sku: string;
  yardage: string;
  discountLabel?: string;
  originalPrice?: string;
  currentPriceRange: string;
  unitLabel?: string;
  imageUrl?: string;
};

export type DiscountedRemnantsProps = {
  items: DiscountedRemnantItem[];
  onAddToCart?: (item: DiscountedRemnantItem) => void;
};

const DiscountedRemnants: React.FC<DiscountedRemnantsProps> = ({
  items,
  onAddToCart,
}) => {
  return (
    <div className="border-l border-border h-full py-[24px]">
      {/* Inner: 24px padding + shadow (not on parent) */}
      <div className="w-[90%] p-[20px] mx-auto  shadow-[0_0_2px_0_rgba(0,0,0,0.12),0_2px_4px_0_rgba(0,0,0,0.14)] bg-[#FFFFFF] h-full">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-tertiary/15 text-tertiary">
            <SecureIcon width={18} height={18} color="var(--color-tertiary)" />
          </div>
          <h3 className="text-lg font-bold text-foreground-default">
            Discounted Remnants
          </h3>
        </div>
        <Divider className="my-4" />

        {/* List - card divs full width, no extra horizontal padding */}
        <div className="flex flex-col">
          {items.map((item, index) => (
            <React.Fragment key={`${item.sku}-${index}`}>
              <div className="w-full py-4">
                {/* Product swatch + details row */}
                <div className="flex gap-[10px] items-center">
                  <div className="h-[50px] w-[80px] shrink-0 overflow-hidden rounded-lg bg-[#DCD8CE]">
                    {item.imageUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={item.imageUrl}
                        alt=""
                        className="h-full w-full object-cover"
                      />
                    ) : null}
                  </div>
                  <div className="">
                    <p className="text-[12px] font-semibold text-foreground-default leading-tight">
                      {item.productName}
                    </p>
                    <div>
                      <p className="text-[10px] text-muted-text mt-0.5">
                        {item.sku} {item.yardage} {item.unitLabel ?? 'Yard'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Product details & pricing + Add to Cart */}
                <div className="min-w-0 flex-1 flex justify-between items-end mt-1">
                  <div className="flex flex-col gap-1 mt-1">
                    {item.discountLabel && (
                      <span className="inline-flex w-fit text-[10px] font-medium text-[#4CAF50]">
                        {item.discountLabel}
                      </span>
                    )}
                    <div className="flex  items-baseline gap-2">
                      {item.originalPrice && (
                        <span className="text-[10px] text-red-600 line-through">
                          {item.originalPrice}
                        </span>
                      )}
                      <span className="text-[10px] font-medium text-foreground-default">
                        {item.currentPriceRange} /{item.unitLabel ?? 'Yard'}
                      </span>
                    </div>
                  </div>
                  <Button
                    variant="tertiary"
                    size="sm"
                    className="h-[28px] text-[12px] shrink-0 rounded-sm  text-white hover:bg-[#2563EB]"
                    onClick={() => onAddToCart?.(item)}
                  >
                    Add to Cart
                    <PlusIcon className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              {index < items.length - 1 && <Divider />}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DiscountedRemnants;
