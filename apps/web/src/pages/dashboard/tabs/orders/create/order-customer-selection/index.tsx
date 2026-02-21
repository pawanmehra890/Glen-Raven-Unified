import { ArchiveIcon } from '@/assets/icons';
import CustomerContact from '@/components/dashboard/customer-select/customer-contact';
import CustomerOrderDetails from '@/components/dashboard/customer-select/customer-order-details';
import DeliverToDetails from '@/components/dashboard/customer-select/deliver-to-details';
import FulfillMethod, {
  defaultFulfillmentMethodData,
} from '@/components/dashboard/customer-select/fullfill-method';
import { useTabsStore } from '@glen-raven/shared';
import { useOrderDataStore } from '@glen-raven/shared/stores/order';

const CreateOrder = () => {
  const { activeTabId, getTabData } = useTabsStore();
  const {
    currentOrderId,
    getCustomerSelect,
    getFulfillmentMethodForOrder,
    setFulfillmentMethodForOrder,
  } = useOrderDataStore();
  // Use OrderNo as store key (order store is keyed by OrderNo)
  const orderKey =
    getTabData(activeTabId ?? '')?.OrderNo ?? currentOrderId ?? '';
  const customerSelect = orderKey ? getCustomerSelect(orderKey) : undefined;
  const addressData = customerSelect?.address as
    | {
        shipToAddress?: {
          addressLine1?: string;
          addressLine2?: string;
          city?: string;
          state?: string;
          zipCode?: string;
          country?: string;
        };
      }
    | undefined;

  const fullAddress = addressData?.shipToAddress
    ? [
        addressData.shipToAddress.addressLine1,
        addressData.shipToAddress.addressLine2,
        addressData.shipToAddress.city,
        addressData.shipToAddress.state,
        addressData.shipToAddress.country,
        addressData.shipToAddress.zipCode,
      ]
        .filter(Boolean)
        .join(', ')
    : '';

  const deliverToDetailsData = {
    label: 'Deliver To',
    options: fullAddress
      ? [
          {
            value: 'ship-to',
            title: 'Ship to address',
            description: fullAddress,
          },
        ]
      : [],
  };

  return (
    <>
      <div className="bg-splashbg min-h-screen flex flex-col">
        {/* Top: header + customer details */}
        <div className="flex justify-between py-[20px] border-b border-border px-[24px]">
          <CustomerContact />
          <CustomerOrderDetails />
        </div>

        {/* Second row: deliver to + fulfillment method */}
        <div className="py-[9px] px-[24px] flex items-center justify-between border-b border-border">
          <DeliverToDetails
            data={deliverToDetailsData}
            defaultValue={fullAddress ? 'ship-to' : undefined}
          />
          <FulfillMethod
            data={defaultFulfillmentMethodData}
            value={
              orderKey
                ? (getFulfillmentMethodForOrder(orderKey) as
                    | 'shipping'
                    | 'pickup'
                    | 'dropship')
                : undefined
            }
            defaultValue="shipping"
            onChange={v =>
              orderKey && setFulfillmentMethodForOrder(orderKey, v)
            }
          />
        </div>

        {/* Centered empty state */}
        <div className="flex-1 flex flex-col items-center justify-center px-4 text-center">
          <ArchiveIcon color="#D1D5DB" width={50} height={50} />
          <p className="mt-3 text-sm text-[#617589]">
            Start by searching and adding products to cart
          </p>
        </div>
      </div>
    </>
  );
};

export default CreateOrder;
