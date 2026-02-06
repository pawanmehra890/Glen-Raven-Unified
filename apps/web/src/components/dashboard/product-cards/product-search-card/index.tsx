import React from 'react';
import { ArrowOutwardIcon } from '@/assets/icons';
import {
  type OrderProductDetailProps,
  QuantityAndActions,
} from '@/components/dashboard/product-cards/product-cart-details';
import { cn } from '@/lib/utils';
import { useTabsStore } from '@glen-raven/shared';
import { getTabContent } from '@/utils/tabContentMap';

export interface ProductSearchCardProps {
  /** Compact meta shown on the card */
  productId: string;
  productName: string;
  size: string;
  colour: string;
  currentPriceRange: string;
  originalPriceRange?: string;
  saveText?: string; // e.g. "Save upto $90 (56%)"
  unitLabel?: string;
  /** Full detail used inside the popover */
  detail: OrderProductDetailProps;
  className?: string;
}

const ProductSearchCard: React.FC<ProductSearchCardProps> = ({
  productId,
  productName,
  size,
  colour,
  currentPriceRange,
  originalPriceRange,
  saveText,
  unitLabel = 'Yard',
  detail,
  className,
}) => {
  const { activeTabId, updateTabContent } = useTabsStore();

  const handleAddToCart = () => {
    const tabId = activeTabId;
    const content = getTabContent('cart-in-products');

    if (tabId && content) {
      updateTabContent(tabId, content);
    }
  };

  return (
    <div
      className={cn(
        'w-full rounded-[6px] bg-white  border border-border px-4 py-4 = gap-4',
        className
      )}
    >
      {/* Thumbnail + meta */}
      <div className="flex justify-between">
        <div className="flex gap-4">
          <div className="shrink-0 w-[70px] h-[70px] rounded-[12px] overflow-hidden bg-background-muted">
            <img
              src={detail.mainImage}
              alt={productName}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Middle content */}
          <div className="flex-1 flex flex-col justify-between gap-2">
            <div className="text-[12px] text-[#4B5563] space-y-0.5">
              <p>
                <span className=" text-muted-text ">Product ID :</span>{' '}
                <span className="text-muted-text">{productId}</span>
              </p>
              <p>
                <span className="font-medium  text-muted-text">Product :</span>{' '}
                <span className="text-muted-text">{productName}</span>
              </p>
              <p>
                <span className="font-medium  text-muted-text">Size :</span>{' '}
                <span className="text-muted-text">{size}</span>
              </p>
              <p>
                <span className="font-medium  text-muted-text">Colour :</span>{' '}
                <span className="text-muted-text">{colour}</span>
              </p>
            </div>
          </div>
        </div>
        <ArrowOutwardIcon width={14} height={14} color="#4B5563" />
      </div>

      {/* Right actions */}
      <div className="flex justify-between items-end gap-2 mt-3">
        <div className="mt-2">
          <p className="text-[12px] font-semibold text-[#111827]">
            {currentPriceRange}{' '}
            <span className="text-[13px]">/{unitLabel}</span>
          </p>
          {saveText && (
            <p className="text-[12px] text-[#16A34A] font-semibold mt-1">
              {saveText}
            </p>
          )}
          {originalPriceRange && (
            <p className="text-[12px] text-[#DC2626] line-through mt-0.5">
              {originalPriceRange}
            </p>
          )}
        </div>
        <QuantityAndActions
          unitLabel={unitLabel}
          onAddToCart={handleAddToCart}
        />
      </div>
    </div>
  );
};

export default ProductSearchCard;

// Wrapper for SearchCommand
export type ProductSearchItem = {
  id: string;
  productId: string;
  productName: string;
  size: string;
  colour: string;
  currentPriceRange: string;
  originalPriceRange?: string;
  saveText?: string;
  unitLabel?: string;
  detail: OrderProductDetailProps;
};

export const ProductSearchCommandCard: React.FC<{
  item: ProductSearchItem;
  onClick?: (item: ProductSearchItem) => void;
  searchQuery?: string;
}> = ({ item }) => {
  return (
    <ProductSearchCard
      productId={item.productId}
      productName={item.productName}
      size={item.size}
      colour={item.colour}
      currentPriceRange={item.currentPriceRange}
      originalPriceRange={item.originalPriceRange}
      saveText={item.saveText}
      unitLabel={item.unitLabel}
      detail={item.detail}
    />
  );
};
