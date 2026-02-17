import React from 'react';

// Lazy load all tab components
const AllOrders = React.lazy(
  () => import('@/pages/dashboard/tabs/orders/create/order-table')
);
const OrderTracking = React.lazy(
  () => import('@/pages/dashboard/tabs/orders/create/order-tracking')
);
const AllBusiness = React.lazy(
  () => import('@/pages/dashboard/tabs/business/all-list')
);
const OrderLines = React.lazy(
  () => import('@/pages/dashboard/tabs/orders/create/order-lines')
);
const SearchProduct = React.lazy(
  () => import('@/pages/dashboard/tabs/orders/create/product-search-cart')
);
const CreateBusiness = React.lazy(
  () => import('@/pages/dashboard/tabs/business/create')
);

const CustomerOrder = React.lazy(
  () => import('@/pages/dashboard/tabs/orders/create/customer-orders')
);
const BusinessContact = React.lazy(
  () =>
    import('@/pages/dashboard/tabs/orders/order-business-details/business-details')
);

const ProductSearchCart = React.lazy(
  () => import('@/pages/dashboard/tabs/orders/create/product-search-cart')
);
const BusinessDetails = React.lazy(
  () =>
    import('@/pages/dashboard/tabs/orders/order-business-details/business-details')
);
const ProductCartDetails = React.lazy(
  () => import('@/pages/dashboard/tabs/orders/create/product-cart-details')
);
const CartInProducts = React.lazy(
  () => import('@/pages/dashboard/tabs/orders/create/cart-in-products')
);

const Allocation = React.lazy(
  () => import('@/pages/dashboard/tabs/orders/create/allocation')
);
const CustomerSelection = React.lazy(
  () => import('@/pages/dashboard/tabs/orders/create/order-customer-selection')
);
/**
 * Map of tab IDs to their content components
 * This is used to restore tab content after page refresh
 */
export const TAB_CONTENT_MAP: Record<string, () => React.ReactNode> = {
  orders: () => <AllOrders />,
  ordertracking: () => <OrderTracking />,
  business: () => <AllBusiness />,
  'business-details': () => <BusinessDetails />,
  'order-lines': () => <OrderLines />,
  'search-product': () => <SearchProduct />,
  'create-business': () => <CreateBusiness />,
  'customer-orders': () => <CustomerOrder />,
  'business-contact': () => <BusinessContact />,
  'product-search-cart': () => <ProductSearchCart />,
  'product-cart-details': () => <ProductCartDetails />,
  'cart-in-products': () => <CartInProducts />,
  allocation: () => <Allocation />,
  'create-order': () => <CustomerSelection />,
  // 'customer-details': () => <CustomerDetails />,
  // Add more mappings as you add new tabs
};

/**
 * Get content component for a tab ID
 *
 * - Static IDs: direct lookup in TAB_CONTENT_MAP
 * - Dynamic IDs (prefix-based):
 *    - draft-order-xxxx       → product-search-cart
 *    - create-order-xxxx / create-order → create-order
 *    - business-details-xxxx  → business-details
 *    - (extend with more prefixes as needed)
 */
export const getTabContent = (tabId: string): React.ReactNode | null => {
  let key = tabId;

  if (tabId.startsWith('draft-order-')) {
    // key = 'product-search-cart';
    key = 'create-order';
  } else if (tabId.startsWith('create-order')) {
    key = 'create-order';
  } else if (tabId.startsWith('business-details-')) {
    key = 'business-details';
  }

  const contentFactory = TAB_CONTENT_MAP[key];
  return contentFactory ? contentFactory() : null;
};
