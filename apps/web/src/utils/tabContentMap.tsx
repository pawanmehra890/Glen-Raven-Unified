import React from 'react';

// Lazy load all tab components
const AllOrders = React.lazy(
  () => import('@/pages/dashboard/tabs/orders/order-table')
);
const OrderTracking = React.lazy(
  () => import('@/pages/dashboard/tabs/order-tracking')
);
const AllBusiness = React.lazy(
  () => import('@/pages/dashboard/tabs/business/all-list')
);
const OrderLines = React.lazy(
  () => import('@/pages/dashboard/tabs/order-lines')
);
const SearchProduct = React.lazy(
  () => import('@/pages/dashboard/tabs/business/product-search-cart')
);
const CreateBusiness = React.lazy(
  () => import('@/pages/dashboard/tabs/business/create')
);

const CustomerOrder = React.lazy(
  () => import('@/pages/dashboard/tabs/customer-details')
);
const BusinessContact = React.lazy(
  () => import('@/pages/dashboard/tabs/business/business-contact')
);

const ProductSearchCart = React.lazy(
  () => import('@/pages/dashboard/tabs/business/product-search-cart')
);
const BusinessDetails = React.lazy(
  () => import('@/pages/dashboard/tabs/business/business-details')
);
const ProductCartDetails = React.lazy(
  () => import('@/pages/dashboard/tabs/business/product-cart-details')
);
/**
 * Map of tab IDs to their content components
 * This is used to restore tab content after page refresh
 */
export const TAB_CONTENT_MAP: Record<string, () => React.ReactNode> = {
  orders: () => <AllOrders />,
  ordertracking: () => <OrderTracking />,
  'business': () => <AllBusiness />,
  'business-details': () => <BusinessDetails />,
  'order-lines': () => <OrderLines />,
  'search-product': () => <SearchProduct />,
  'create-business': () => <CreateBusiness />,
  'customer-orders': () => <CustomerOrder />,
  'business-contact': () => <BusinessContact />,
  'product-search-cart': () => <ProductSearchCart />,
  'product-cart-details': () => <ProductCartDetails />,
  // 'customer-details': () => <CustomerDetails />,
  // Add more mappings as you add new tabs
};

/**
 * Get content component for a tab ID
 */
export const getTabContent = (tabId: string): React.ReactNode | null => {
  const contentFactory = TAB_CONTENT_MAP[tabId];
  return contentFactory ? contentFactory() : null;
};


