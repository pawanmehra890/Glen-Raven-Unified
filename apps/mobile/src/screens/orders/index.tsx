// apps/mobile/src/screens/orders/index.tsx
import React, { useMemo, useState } from 'react';

import EmptyOrderView from './EmptyOrderView';
import OrdersView, { OrderStatusFilter, Order } from './OrderView';

const IMAGE_POOL = [
  'https://cdn.pixabay.com/photo/2012/04/26/22/31/fabric-43354_1280.jpg',
  'https://cdn.pixabay.com/photo/2023/01/24/21/59/material-7742102_1280.jpg',
  'https://cdn.pixabay.com/photo/2019/10/28/23/35/turquoise-4585903_1280.jpg',
  'https://cdn.pixabay.com/photo/2015/11/07/14/40/fabric-1031932_1280.jpg',
  'https://cdn.pixabay.com/photo/2017/10/29/21/41/texture-2900900_1280.jpg',
  'https://cdn.pixabay.com/photo/2015/11/07/14/40/fabric-1031932_1280.jpg',
];

export default function OrdersController() {
  const [hasOrders] = useState<boolean>(true);
  const [selectedStatus, setSelectedStatus] =
    useState<OrderStatusFilter>('all');

  const orders: Order[] = useMemo(
    () => [
      // Active
      {
        id: 'BF-90234',
        status: 'SHIPPED',
        dateLabel: 'Jan 15, 2024',
        itemsLabel: '12 Skus',
        amountLabel: '$4,250.00',
        images: [IMAGE_POOL[0], IMAGE_POOL[1], IMAGE_POOL[2]],
        moreCount: 9,
        infoType: 'shipping',
        shippingInfo: {
          arrivingDate: 'Jan 22',
          location: 'Memphis Hub',
        },
      },
      {
        id: 'HW-77102',
        status: 'READY_FOR_PICKUP',
        dateLabel: 'Jan 12, 2024',
        itemsLabel: '45 Rolls',
        amountLabel: '$1890.00',
        images: [IMAGE_POOL[3], IMAGE_POOL[4]],
        moreCount: 1,
        infoType: 'pickup',
        pickupInfo: {
          availableFrom: 'Jan 20',
          location: 'Warehouse A',
        },
      },

      // Completed (Recent History)
      {
        id: 'KF-33012',
        status: 'DELIVERED',
        deliveredLabel: 'Delivered Dec 28, 2023',
        amountLabel: '$840.00',
        historyImages: [IMAGE_POOL[2], IMAGE_POOL[0]],
      },
      {
        id: 'KF-32988',
        status: 'DELIVERED',
        deliveredLabel: 'Delivered Dec 15, 2023',
        amountLabel: '$2,105.50',
        historyImages: [IMAGE_POOL[1]],
      },
    ],
    []
  );

  if (!hasOrders) return <EmptyOrderView />;

  return (
    <OrdersView
      selectedStatus={selectedStatus}
      onChangeStatus={setSelectedStatus}
      orders={orders}
    />
  );
}
