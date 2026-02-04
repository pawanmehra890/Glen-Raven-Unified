import OrderInfo, {
  type OrderInfoData,
} from '@/components/dashboard/order-tracking/order-info';
import type { DropdownOption } from '@/components/ui/DropdownMenu';

const orderInfoData: OrderInfoData = {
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
};

const CustomerOrderDetails = () => {
  const handleOrderNotesClick = (option: DropdownOption) => {
    console.log('Order notes', option);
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
