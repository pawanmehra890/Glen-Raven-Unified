import { useRef } from 'react';
import { PencilIcon, Trash2Icon } from '@/assets/icons';
import Badge from '@/components/badge/badge';
import {
  QuantityAndActions,
  SidemarkList,
  type QuantityAndActionsRef,
} from '@/components/dashboard/product-cards/product-cart-details';
import { cn } from '@/lib/utils';
import { formatQuantityUS } from '@glen-raven/shared';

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
  allocationDone?: boolean;
  chargesDone?: boolean;
  discountsDone?: boolean;
  onDelete?: (item: CartInProductItem) => void;
  onEdit?: (item: CartInProductItem) => void;
  isEditing?: boolean;
  onSaveQuantity?: (lineId: string, newQuantity: string) => void;
  onCancelEdit?: () => void;
  onTitleClick?: (item: CartInProductItem) => void;
};

const doneDot = (
  <span
    className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full"
    style={{ backgroundColor: '#15803D' }}
    aria-hidden
  />
);

const CartInProductActions = ({
  labels,
  onClick,
  allocationDone,
  chargesDone,
  discountsDone,
}: {
  labels: string[];
  onClick?: (label: string) => void;
  allocationDone?: boolean;
  chargesDone?: boolean;
  discountsDone?: boolean;
}) => {
  if (!labels.length) return null;
  return (
    <div className="flex flex-wrap gap-2">
      {labels.map(label => (
        <button
          key={label}
          type="button"
          className="relative px-3 py-1 rounded border border-[#E4E4E7] bg-[#F9FAFB] text-[11px] text-[#4B5563] hover:bg-[#E5E7EB]"
          onClick={() => onClick?.(label)}
        >
          {label === 'Allocation' && allocationDone && doneDot}
          {label === 'Charge' && chargesDone && doneDot}
          {label === 'Discounts' && discountsDone && doneDot}
          {label}
        </button>
      ))}
    </div>
  );
};

const CartInProduct = ({
  item,
  className,
  onChipClick,
  allocationDone,
  chargesDone,
  discountsDone,
  onDelete,
  onEdit,
  isEditing,
  onSaveQuantity,
  onCancelEdit,
  onTitleClick,
}: Props) => {
  const qtyRef = useRef<QuantityAndActionsRef>(null);

  const handleSaveQty = () => {
    const raw = qtyRef.current?.getValue() ?? '';
    const trimmed = raw.trim();
    if (trimmed !== '') {
      const formatted = formatQuantityUS(trimmed);
      if (formatted !== formatQuantityUS(item.yardage)) {
        onSaveQuantity?.(item.id, formatted);
      }
      onCancelEdit?.();
    } else {
      onCancelEdit?.();
    }
  };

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
            <h3
              className="text-sm font-semibold text-foreground-default leading-snug truncate cursor-pointer hover:text-tertiary"
              onClick={() => onTitleClick?.(item)}
            >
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
            key={isEditing ? `edit-${item.id}` : `view-${item.id}`}
            ref={qtyRef}
            unitLabel={item.unitLabel ?? 'Yard'}
            showButton={false}
            value={formatQuantityUS(item.yardage)}
            disabled={!isEditing}
          />
        </div>
      </div>

      {/* Action chips row + Edit/Delete or Save/Cancel */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        {item.actionChips && item.actionChips.length > 0 && (
          <CartInProductActions
            labels={item.actionChips}
            onClick={label => onChipClick?.(label, item)}
            allocationDone={allocationDone}
            chargesDone={chargesDone}
            discountsDone={discountsDone}
          />
        )}
        <div className="flex items-center gap-4 text-[12px]">
          {isEditing ? (
            <>
              <button
                type="button"
                className="text-[#2563EB] font-medium hover:underline flex items-center gap-[3px]"
                onClick={handleSaveQty}
              >
                Save
              </button>
              <button
                type="button"
                className="text-[#6B7280] font-medium hover:underline flex items-center gap-[3px]"
                onClick={onCancelEdit}
              >
                Cancel
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                className="text-[#2563EB] font-medium hover:underline flex items-center gap-[3px]"
                onClick={() => onEdit?.(item)}
              >
                <PencilIcon className="w-4 h-4" width={8} height={8} />
                Edit
              </button>
              <button
                type="button"
                className="text-[#EF4444] font-medium hover:underline flex items-center gap-[3px]"
                onClick={() => onDelete?.(item)}
              >
                <Trash2Icon width={14} height={14} />
                Delete
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default CartInProduct;
