import React from 'react';

// Lazy load all tab components
const AllOrders = React.lazy(
  () => import('@/pages/dashboard/tabs/orders/order-table')
);
const OrderTracking = React.lazy(
  () => import('@/pages/dashboard/tabs/order-tracking')
);
const AllCustomers = React.lazy(
  () => import('@/pages/dashboard/tabs/customers')
);
const OrderLines = React.lazy(
  () => import('@/pages/dashboard/tabs/order-lines')
);
const SearchProduct = React.lazy(
  () => import('@/pages/dashboard/tabs/product-search-cart')
);
const CreateBusiness = React.lazy(
  () => import('@/pages/dashboard/tabs/business/create')
);

/**
 * Map of tab IDs to their content components
 * This is used to restore tab content after page refresh
 */
export const TAB_CONTENT_MAP: Record<string, () => React.ReactNode> = {
  orders: () => <AllOrders />,
  ordertracking: () => <OrderTracking />,
  customers: () => <AllCustomers />,
  'order-lines': () => <OrderLines />,
  'search-product': () => <SearchProduct />,
  'create-business': () => <CreateBusiness />,
  // Add more mappings as you add new tabs
};

/**
 * Get content component for a tab ID
 */
export const getTabContent = (tabId: string): React.ReactNode | null => {
  const contentFactory = TAB_CONTENT_MAP[tabId];
  return contentFactory ? contentFactory() : null;
};
