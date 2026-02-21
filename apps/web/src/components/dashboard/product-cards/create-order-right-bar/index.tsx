import OrderSummary, {
  type OrderSummaryItem,
} from '@/components/dashboard/order-tracking/order-summary';
import {
  CircleIcon,
  ListViewIcon,
  PlusBoxIcon,
  CircleCheckIcon,
  PencilIcon,
} from '@/assets/icons';
import { cn } from '@/lib/utils';
import { GridIcon, DollarIcon, DiscountIcon, Truck2Icon } from '@/assets/icons';
import SpecialServicesModalBase from '../../modals/create-order/special-services';
import AddHeaderLevelChargesModal from '../../modals/create-order/add-header-level-charges';
import AddHeaderLevelDiscountsModal from '../../modals/create-order/add-header-level-discounts';
import SelectCarrierModal from '../../modals/create-order/select-carrier';
import { useState, useEffect } from 'react';
import { useOrderDataStore } from '@glen-raven/shared/stores/order';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';

export type CreateOrderTaskItem = {
  title: string;
  status: string;
  icon?: React.ReactNode;
  actionLabel?: string; // default: "Add"
  onAction?: () => void;
};

type CreateOrderRightBarProps = {
  summaryItems: OrderSummaryItem[];
  summaryTotal: string;
  orderDetails?: {
    payment: string;
    paymentAccount: string;
  };
  orderHeaderKey: string;
};

const OrderDetailsCard = ({
  payment,
  paymentAccount,
}: {
  payment: string;
  paymentAccount: string;
}) => {
  return (
    <div className="rounded-xl border border-[#E5E7EB] bg-white px-4 py-3  gap-3">
      <div className="flex items-center gap-2">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#532EF61A] text-tertiary shrink-0">
          <ListViewIcon className="w-4 h-4" color="#532EF6" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-[#111827] mb-2">
            Order Details
          </p>
        </div>
      </div>
      <div className="space-y-2.75 text-xs mt-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[#71717A]">Payment</span>
          <span className="text-[#111827] font-medium">{payment}</span>
        </div>
        <div className="flex items-center justify-between gap-2">
          <span className="text-[#71717A]">Payment Account</span>
          <span className="text-[#111827] font-medium truncate">
            {paymentAccount}
          </span>
        </div>
      </div>
    </div>
  );
};

// Small reusable task row: "Special Services / Not started / Add" or "Special Services / Added / Edit"
const CreateOrderTaskRow = ({
  title,
  status,
  icon,
  actionLabel,
  onAction,
}: CreateOrderTaskItem) => {
  const actionText = actionLabel ?? 'Add';
  const isDone = status === 'Added';

  return (
    <div className="flex items-center justify-between gap-3 rounded-lg border border-[#E4E4E7] bg-white px-3 py-2.5">
      <div className="flex items-center gap-3 min-w-0">
        {icon && (
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#EEF2FF] text-tertiary shrink-0">
            {icon}
          </div>
        )}
        <div className="min-w-0">
          <p className="text-sm font-medium text-[#111827] truncate">{title}</p>
          <p
            className={cn(
              'text-xs mt-0.5 flex items-center gap-1.5',
              isDone ? 'text-[#15803D]' : 'text-[#B91C1C]'
            )}
          >
            {isDone ? (
              <CircleCheckIcon
                className="shrink-0 mt-0.5"
                width={18}
                height={18}
                color="#15803D"
              />
            ) : (
              <CircleIcon
                className="shrink-0 mt-0.5"
                width={20}
                height={20}
                color="#B91C1C"
              />
            )}
            {status}
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={onAction}
        className={cn(
          'inline-flex items-center gap-1 text-sm font-medium text-[#2563EB] hover:underline shrink-0'
        )}
      >
        {isDone ? (
          <PencilIcon className="w-4 h-4" />
        ) : (
          <PlusBoxIcon className="w-4 h-4" />
        )}
        {actionText}
      </button>
    </div>
  );
};

const CreateOrderRightBar = ({
  summaryItems,
  summaryTotal,
  orderDetails,
  orderHeaderKey,
}: CreateOrderRightBarProps) => {
  // Get order data and actions from zustand store
  const {
    getHeaderSpecialServicesForOrder,
    setHeaderSpecialServicesForOrder,
    getHeaderChargesForOrder,
    setHeaderChargesForOrder,
    getHeaderDiscountsForOrder,
    setHeaderDiscountsForOrder,
    getCarrierSelectionForOrder,
    setCarrierSelectionForOrder,
    markHeaderTaskDoneForOrder,
  } = useOrderDataStore();

  // Get data from store
  const specialServicesData = getHeaderSpecialServicesForOrder(orderHeaderKey);
  const chargesData = getHeaderChargesForOrder(orderHeaderKey) as {
    charges?: Record<string, unknown>;
    contactType?: string;
    contactDetails?: string;
  } | null;
  const discountsData = getHeaderDiscountsForOrder(orderHeaderKey) as {
    discounts?: Record<string, unknown>;
    contactType?: string;
    contactDetails?: string;
  } | null;
  const carrierSelectionData = getCarrierSelectionForOrder(orderHeaderKey) as {
    carriers?: any[];
  } | null;

  const [showSpecialServices, setShowSpecialServices] =
    useState<boolean>(false);
  const [showCharges, setShowCharges] = useState<boolean>(false);
  const [showDiscounts, setShowDiscounts] = useState<boolean>(false);
  const [showCarrierSelection, setShowCarrierSelection] =
    useState<boolean>(false);

  // Helper to check if object has meaningful data
  const hasData = (obj: any) =>
    obj && typeof obj === 'object' && Object.keys(obj).length > 0;

  const [hasSpecialServices, setHasSpecialServices] = useState<boolean>(
    hasData(specialServicesData)
  );
  const [hasCharges, setHasCharges] = useState<boolean>(
    hasData(chargesData?.charges)
  );
  const [hasDiscounts, setHasDiscounts] = useState<boolean>(
    hasData(discountsData?.discounts)
  );
  const [hasCarrierSelection, setHasCarrierSelection] = useState<boolean>(
    !!(carrierSelectionData?.carriers?.length ?? 0)
  );

  useEffect(() => {
    setHasSpecialServices(hasData(specialServicesData));
  }, [specialServicesData]);

  useEffect(() => {
    setHasCharges(hasData(chargesData?.charges));
  }, [chargesData]);

  useEffect(() => {
    setHasDiscounts(hasData(discountsData?.discounts));
  }, [discountsData]);

  useEffect(() => {
    setHasCarrierSelection(!!(carrierSelectionData?.carriers?.length ?? 0));
  }, [carrierSelectionData]);

  const handleSpecialServicesSave = (data: any) => {
    setHasSpecialServices(true);
    setHeaderSpecialServicesForOrder(orderHeaderKey, data);
    markHeaderTaskDoneForOrder(orderHeaderKey, 'special-services');
  };

  const handleChargesSave = (data: any) => {
    setHasCharges(true);
    setHeaderChargesForOrder(orderHeaderKey, data);
    markHeaderTaskDoneForOrder(orderHeaderKey, 'charges');
  };

  const handleDiscountsSave = (data: any) => {
    setHasDiscounts(true);
    setHeaderDiscountsForOrder(orderHeaderKey, data);
    markHeaderTaskDoneForOrder(orderHeaderKey, 'discounts');
  };

  const handleCarrierSelectionSave = (carriers: any[], deliveryInfo: any) => {
    setHasCarrierSelection(true);
    setCarrierSelectionForOrder(orderHeaderKey, { carriers, deliveryInfo });
    markHeaderTaskDoneForOrder(orderHeaderKey, 'carrier-selection');
  };

  return (
    <div className="bg-[#FFFFFF] overflow-y-auto space-y-6 p-4 border-l border-border">
      <>
        <Label htmlFor="export-order" className="flex items-center gap-2">
          <Checkbox
            id="export-order"
            checked={true}
            onCheckedChange={() => {}}
          />
          Export Order
        </Label>
      </>

      {orderDetails && (
        <OrderDetailsCard
          payment={orderDetails.payment}
          paymentAccount={orderDetails.paymentAccount}
        />
      )}
      <div className="space-y-2">
        <CreateOrderTaskRow
          key="special-services"
          title="Special Services"
          status={hasSpecialServices ? 'Added' : 'Not started'}
          icon={<GridIcon className="w-4 h-4" />}
          actionLabel={hasSpecialServices ? 'Edit' : 'Add'}
          onAction={() => setShowSpecialServices(true)}
        />
        <CreateOrderTaskRow
          key="charges"
          title="Charges"
          status={hasCharges ? 'Added' : 'Not started'}
          icon={<DollarIcon className="w-4 h-4" />}
          actionLabel={hasCharges ? 'Edit' : 'Add'}
          onAction={() => setShowCharges(true)}
        />
        <CreateOrderTaskRow
          key="discounts"
          title="Discounts"
          status={hasDiscounts ? 'Added' : 'Not started'}
          icon={<DiscountIcon className="w-4 h-4" />}
          actionLabel={hasDiscounts ? 'Edit' : 'Add'}
          onAction={() => setShowDiscounts(true)}
        />
        <CreateOrderTaskRow
          key="carrier-selection"
          title="Carrier Selection"
          status={hasCarrierSelection ? 'Added' : 'Not started'}
          icon={<Truck2Icon className="w-4 h-4" />}
          actionLabel={hasCarrierSelection ? 'Edit' : 'Add'}
          onAction={() => setShowCarrierSelection(true)}
        />
      </div>
      <OrderSummary items={summaryItems} total={summaryTotal} />

      {showSpecialServices && (
        <SpecialServicesModalBase
          open={showSpecialServices}
          onClose={() => setShowSpecialServices(false)}
          orderHeaderKey={orderHeaderKey}
          initialData={specialServicesData}
          onSave={handleSpecialServicesSave}
          onSaveSuccess={() => setShowSpecialServices(false)}
        />
      )}
      {showCharges && (
        <AddHeaderLevelChargesModal
          open={showCharges}
          onClose={() => setShowCharges(false)}
          orderHeaderKey={orderHeaderKey}
          initialCharges={{
            charges: (chargesData?.charges ?? {}) as Record<string, unknown>,
            contactType: chargesData?.contactType ?? '',
            contactDetails: chargesData?.contactDetails ?? '',
          }}
          onSave={handleChargesSave}
          onSaveSuccess={() => setShowCharges(false)}
        />
      )}
      {showDiscounts && (
        <AddHeaderLevelDiscountsModal
          open={showDiscounts}
          onClose={() => setShowDiscounts(false)}
          orderHeaderKey={orderHeaderKey}
          initialDiscounts={{
            discounts: (discountsData?.discounts ?? {}) as Record<
              string,
              unknown
            >,
            contactType: discountsData?.contactType ?? '',
            contactDetails: discountsData?.contactDetails ?? '',
          }}
          onSave={handleDiscountsSave}
          onSaveSuccess={() => setShowDiscounts(false)}
        />
      )}
      {showCarrierSelection && (
        <SelectCarrierModal
          open={showCarrierSelection}
          onClose={() => setShowCarrierSelection(false)}
          orderHeaderKey={orderHeaderKey}
          initialCarriers={(carrierSelectionData?.carriers ?? []) as any[]}
          onApply={handleCarrierSelectionSave}
          onSaveSuccess={() => setShowCarrierSelection(false)}
        />
      )}
    </div>
  );
};

export default CreateOrderRightBar;
