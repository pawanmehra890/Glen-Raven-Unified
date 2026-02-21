import React from 'react';
import { CartIcon } from '@/assets/icons';
import DropdownMenu, {
  type DropdownOption,
} from '@/components/ui/DropdownMenu';
import { cn } from '@/lib/utils';
import Badge, { type BadgeVariant } from '@/components/badge/badge';
import { formatDate, useTabsStore } from '@glen-raven/shared';
import { useOrderDataStore } from '@glen-raven/shared/stores/order';

export type OrderStatus =
  | 'draft'
  | 'confirmed'
  | 'pending'
  | 'shipped'
  | 'delivered'
  | 'cancelled'
  | 'inactive';

export interface OrderInfoData {
  orderNumber: string;
  orderStatus: OrderStatus;
  orderDate: Date | string;
  orderNotes?: DropdownOption[];
}

const statusConfig: Record<
  OrderStatus,
  { label: string; variant: BadgeVariant }
> = {
  draft: { label: 'Inactive', variant: 'inactive' },
  confirmed: { label: 'Confirmed', variant: 'confirmed' },
  pending: { label: 'Pending', variant: 'pending' },
  shipped: { label: 'Shipped', variant: 'shipped' },
  delivered: { label: 'Delivered', variant: 'delivered' },
  cancelled: { label: 'Cancelled', variant: 'cancelled' },
  inactive: { label: 'Inactive', variant: 'inactive' },
};

/**
 * Default order info – replace with API data
 */
export const getDefaultOrderInfo = (): OrderInfoData => ({
  orderNumber: '4445636',
  orderStatus: 'inactive',
  orderDate: new Date('2024-05-28T10:30:00'),
  orderNotes: [
    {
      label: 'View Order Notes',
      value: 'view',
      onClick: () => console.log('View order notes'),
    },
    {
      label: 'Add Order Note',
      value: 'add',
      onClick: () => console.log('Add order note'),
    },
  ],
});

interface IOrderInfoProps {
  data: OrderInfoData;
  onOrderNotesClick?: (option: DropdownOption) => void;
  className?: string;
}

const isValidOrderDate = (
  d: Date | string | null | undefined
): d is Date | string => {
  if (d == null) return false;
  const parsed =
    typeof d === 'object' && d instanceof Date ? d : new Date(d as string);
  return !Number.isNaN(parsed.getTime());
};

const OrderInfo: React.FC<IOrderInfoProps> = ({
  data,
  onOrderNotesClick,
  className,
}) => {
  const { currentOrderId, getCustomerSelect, getDraftOrderResponseForOrder } =
    useOrderDataStore();
  const { activeTabId, getTabData } = useTabsStore();
  const orderIdForLookup =
    currentOrderId ??
    (activeTabId
      ? (getTabData(activeTabId)?.OrderNo as string | undefined)
      : undefined);
  const customerSelect = orderIdForLookup
    ? getCustomerSelect(orderIdForLookup)
    : undefined;
  const draftResponse = orderIdForLookup
    ? getDraftOrderResponseForOrder(orderIdForLookup)
    : undefined;
  const orderDateFromStore =
    (customerSelect?.orderDate as string | undefined) ??
    (draftResponse?.OrderDate as string | undefined);
  const displayDate = isValidOrderDate(data.orderDate)
    ? data.orderDate
    : orderDateFromStore
      ? new Date(orderDateFromStore)
      : new Date();

  const status = statusConfig[data.orderStatus] || statusConfig.draft;
  // const formattedDate =
  //   typeof data.orderDate === 'string'
  //     ? data.orderDate
  //     : format(data.orderDate, 'EEE, d MMM h:mm a');

  return (
    <div className={cn('flex items-start gap-4', className)}>
      <div className="flex flex-col items-end gap-2">
        <div className="flex items-start gap-2">
          <div className="mt-1">
            <Badge title={status.label} variant={status.variant} />
            <div className="flex items-center gap-4 mt-1">
              {data?.orderStatus !== 'inactive' &&
                data?.orderNotes &&
                data.orderNotes.length > 0 && (
                  <DropdownMenu
                    trigger={
                      <span className="text-[12px] font-semibold text-[#3F3F46]">
                        Order Notes
                      </span>
                    }
                    contentWidth={332}
                    sectionTitle="Details"
                    options={data.orderNotes}
                    onOptionClick={onOrderNotesClick}
                    align="end"
                  />
                )}
            </div>
          </div>
          <div className="">
            <div className="flex flex-col items-end">
              <span className="text-[18px] font-medium text-gray-900">
                Order #{data.orderNumber}
              </span>
            </div>
            <span className="text-[14px] text-input-placeholder">
              {formatDate(displayDate, {
                format: 'EEE, d MMM h:mm a',
                fallback: '—',
              })}
            </span>
          </div>
          <div className="bg-[#B75E001A] rounded-full w-[50px] h-[50px] flex justify-center items-center">
            <CartIcon width={23} height={23} color="#B75E00" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderInfo;
