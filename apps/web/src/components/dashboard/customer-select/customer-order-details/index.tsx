import OrderInfo, {
  type OrderInfoData,
} from '@/components/dashboard/order-tracking/order-info';
import type { DropdownOption } from '@/components/ui/DropdownMenu';
import { useTabsStore } from '@glen-raven/shared';

const CustomerOrderDetails = () => {
  const activeTabId = useTabsStore(state => state.activeTabId);
  const getTabData = useTabsStore(state => state.getTabData);

  const handleOrderNotesClick = (option: DropdownOption) => {
    console.log('Order notes', option);
  };

  // Get tab data for the active tab
  const tabData = activeTabId ? getTabData(activeTabId) : null;

  // Only show if tab data is available (use OrderHeaderKey to match store/localStorage)
  if (!tabData || (!tabData.OrderHeaderKey && !tabData.OrderNo)) {
    return null;
  }

  const rawOrderNumber = (tabData.OrderHeaderKey ?? tabData.OrderNo) as string;
  const orderInfoData: OrderInfoData = {
    orderNumber: rawOrderNumber?.startsWith('DRAFT-') ? rawOrderNumber.slice(6) : rawOrderNumber,
    orderStatus: tabData.DraftOrderFlag === 'Y' ? 'inactive' : 'confirmed',
    orderDate: tabData.OrderDate,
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
  };

  return (
    <div className="">
      <OrderInfo
        data={orderInfoData}
        onOrderNotesClick={handleOrderNotesClick}
      />
    </div>
  );
};

export default CustomerOrderDetails;
