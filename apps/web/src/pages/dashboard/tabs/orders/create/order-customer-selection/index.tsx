import { ArchiveIcon } from '@/assets/icons';
import CustomerContact from '@/components/dashboard/customer-select/customer-contact';
import CustomerOrderDetails from '@/components/dashboard/customer-select/customer-order-details';
import DeliverToDetails, {
  type DeliverToDetailsData,
} from '@/components/dashboard/customer-select/deliver-to-details';
import FulfillMethod, {
  defaultFulfillmentMethodData,
} from '@/components/dashboard/customer-select/fullfill-method';
import { useTabsStore } from '@glen-raven/shared';
import { useOrderDataStore } from '@glen-raven/shared/stores/order';

const defaultDeliverToData: DeliverToDetailsData = {
  label: 'Deliver To',
  options: [
    {
      value: 'main',
      title: 'Main address',
      description: '123 Commerce St, Kansas City, MO 64105, US',
    },
    {
      value: 'warehouse',
      title: 'Warehouse',
      description: '456 Industrial Blvd, St. Louis, MO 63101, US',
    },
    {
      value: 'alternate',
      title: 'Alternate / Bill-to',
      description: '789 Office Park Dr, Springfield, MO 65802, US',
    },
  ],
};

const CreateOrder = () => {
  const { activeTabId, getTabData } = useTabsStore();
  const {
    currentOrderId,
    getFulfillmentMethodForOrder,
    setFulfillmentMethodForOrder,
  } = useOrderDataStore();
  // Use OrderNo as store key (order store is keyed by OrderNo)
  const orderKey =
    getTabData(activeTabId ?? '')?.OrderNo ?? currentOrderId ?? '';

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
          <DeliverToDetails data={defaultDeliverToData} defaultValue="main" />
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
