import { PencilIcon, Trash2Icon } from '@/assets/icons';
import Badge from '@/components/badge/badge';
import {
  QuantityAndActions,
  SidemarkList,
} from '@/components/dashboard/product-cards/product-cart-details';
import { cn } from '@/lib/utils';

export type CartInProductSidemark = {
  label: string;
  icon?: React.ReactNode;
};

export type CartInProductItem = {
  id: string;
  title: string;
  sku: string;
  color: string;
  yardage: string;
  unitLabel?: string;
  imageUrl: string;
  discountLabel?: string;
  originalPrice?: string;
  currentPrice: string;
  status?: string; // e.g. 'In Stock'
  sidemarks?: CartInProductSidemark[]; // meta row: id, color, sidemarks, line notes (with icons)
  actionChips?: string[]; // e.g. ['Allocation', 'Charge', 'Discounts']
};

type Props = {
  item: CartInProductItem;
  className?: string;
  onChipClick?: (label: string, item: CartInProductItem) => void;
};

// Small internal component for action chips (Allocation / Charge / Discounts, etc.)
const CartInProductActions = ({
  labels,
  onClick,
}: {
  labels: string[];
  onClick?: (label: string) => void;
}) => {
  if (!labels.length) return null;
  return (
    <div className="flex flex-wrap gap-2">
      {labels.map(label => (
        <button
          key={label}
          type="button"
          className="px-3 py-1 rounded border border-[#E4E4E7] bg-[#F9FAFB] text-[11px] text-[#4B5563] hover:bg-[#E5E7EB]"
          onClick={() => onClick?.(label)}
        >
          {label}
        </button>
      ))}
    </div>
  );
};

const CartInProduct = ({ item, className, onChipClick }: Props) => {
  return (
    <div
      className={cn(
        'bg-white rounded-lg border border-border px-4 py-3 flex flex-col gap-3',
        className
      )}
    >
      {/* Main row: image + details + price/status/qty */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        {/* Image + basic details */}
        <div className="flex items-start gap-4 flex-1 min-w-0">
          <div className="w-[112px] h-[108px] rounded-lg overflow-hidden bg-background-muted flex-shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.imageUrl}
              alt={item.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="min-w-0 space-y-1">
            <h3 className="text-sm font-semibold text-foreground-default leading-snug truncate">
              {item.title}
            </h3>
            {item.sidemarks && item.sidemarks.length > 0 && (
              <SidemarkList sidemarks={item.sidemarks} />
            )}
          </div>
        </div>

        {/* Pricing, status, quantity */}
        <div className="flex flex-col items-end gap-2">
          <div className="flex flex-col items-end gap-1">
            <div className="flex items-center gap-2">
              {item.discountLabel && (
                <span className="inline-flex items-center rounded-md bg-[] px-2.5 py-1 text-[11px] font-medium text-[#036FED]">
                  {item.discountLabel}
                </span>
              )}
              {item.originalPrice && (
                <span className="text-[12px] text-red-600 line-through">
                  {item.originalPrice}/{item.unitLabel ?? 'yard'}
                </span>
              )}
            </div>
            <div className="flex items-center gap-3 flex-col">
              <span className="text-[16px] font-bold text-foreground-default">
                {item.currentPrice}
              </span>
              {item.status && (
                <Badge
                  title={item.status}
                  variant="active"
                  className="rounded px-2.5 py-0.5"
                />
              )}
            </div>
          </div>

          <QuantityAndActions
            unitLabel={item.unitLabel ?? 'Yard'}
            showButton={false}
          />
        </div>
      </div>

      {/* Action chips row */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        {item.actionChips && item.actionChips.length > 0 && (
          <CartInProductActions
            labels={item.actionChips}
            onClick={label => onChipClick?.(label, item)}
          />
        )}
        <div className="flex items-center gap-4 text-[12px]">
          <button
            type="button"
            className="text-[#2563EB] font-medium hover:underline flex items-center gap-[3px]"
          >
            <PencilIcon className="w-4 h-4" width={8} height={8} />
            Edit
          </button>
          <button
            type="button"
            className="text-[#EF4444] font-medium hover:underline flex items-center gap-[3px]"
          >
            <Trash2Icon width={14} height={14} />
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartInProduct;
