import { lazy } from 'react';
import {
  DashboardIcon,
  CartIcon,
  DeliveryReturnIcon,
  WarehouseIcon,
  DollarFileIcon,
  BoxSearchIcon,
  LeftRightArrowOverlapsIcon,
  DollarInHomeIcon,
  TwoUserChatIcon,
  DbBoxIcon,
  PaperOnPadIcon,
  DollarIcon,
  UserIcon,
} from '@/assets/icons';
import { INavigationItem } from '@/constants/navigation';

// Lazy load tab components
const AllOrders = lazy(
  () => import('@/pages/dashboard/tabs/orders/order-table')
);
const AllBusiness = lazy(
  () => import('@/pages/dashboard/tabs/business/all-list')
);

const SearchProduct = lazy(
  () => import('@/pages/dashboard/tabs/business/product-search-cart')
);
const CartInProducts = lazy(
  () => import('@/pages/dashboard/tabs/business/cart-in-products')
);

const Allocation = lazy(
  () => import('@/pages/dashboard/tabs/business/allocation')
);

export const callCenterMenuItems: INavigationItem[] = [
  {
    id: 'home',
    name: 'Home',
    icon: DashboardIcon,
    isHome: true,
  },
  {
    id: 'orders',
    name: 'Orders',
    icon: CartIcon,
    getContent: () => <AllOrders />,
    children: [
      {
        id: 'create-order',
        name: 'Create Order',
        getContent: () => <p>under development</p>,
      },
      {
        id: 'edit-order',
        name: 'Edit Order',
        getContent: () => <p>under development</p>,
      },
      {
        id: 'order-summary',
        name: 'Order Summary',
        getContent: () => <p>under development</p>,
      },
      {
        id: 'order-line',
        name: 'Order Line',
        getContent: () => <p>under development</p>,
      },
     
    ],
  },
  {
    id: 'business',
    name: 'Business',
    icon: UserIcon,
    getContent: () => <AllBusiness />,
    children: [
      {
        id: 'create-business',
        name: 'Create Business',
        getContent: () => <p>under development</p>,
      },
      {
        id: 'business-list',
        name: 'Business List',
        getContent: () => <p>under development</p>,
      },
    ],
  },
  {
    id: 'cart-in-products',
    name: 'Cart in Products',
    icon: CartIcon,
    getContent: () => <CartInProducts />,
  },
  {
    id: 'returns',
    name: 'Returns',
    icon: DeliveryReturnIcon,
    // getContent: () => <p>under development</p>,
    getContent: () => <Allocation />,
    children: [
      {
        id: 'create-return',
        name: 'Create Return',
        getContent: () => <p>under development</p>,
      },
      {
        id: 'return-summary',
        name: 'Return Summary',
        getContent: () => <p>under development</p>,
      },
    ],
  },
  {
    id: 'inventory',
    name: 'Inventory',
    icon: WarehouseIcon,
    getContent: () => <p>under development</p>,
    children: [
      {
        id: 'inventory-console',
        name: 'Inventory Console',
        getContent: () => <p>under development</p>,
      },
      {
        id: 'adjust-inventory',
        name: 'Adjust Inventory',
        getContent: () => <p>under development</p>,
      },
    ],
  },
  {
    id: 'quote-creation',
    name: 'Quote\nCreation',
    icon: DollarFileIcon,
    getContent: () => <p>under development</p>,
  },
  {
    id: 'search-product',
    name: 'Search\nProduct',
    icon: BoxSearchIcon,
    getContent: () => <SearchProduct />,
  },
];

export const inventoryControlMenuItems: INavigationItem[] = [
  {
    id: 'home',
    name: 'Home',
    icon: DashboardIcon,
    isHome: true,
  },
  {
    id: 'orders',
    name: 'Orders',
    icon: CartIcon,
    getContent: () => <AllOrders />,
  },
  {
    id: 'business',
    name: 'Business',
    icon: UserIcon,
    getContent: () => <p>under development</p>,
  },
  {
    id: 'returns',
    name: 'Returns',
    icon: DeliveryReturnIcon,
    getContent: () => <p>under development</p>,
  },
  {
    id: 'inventory',
    name: 'Inventory',
    icon: WarehouseIcon,
    getContent: () => <p>under development</p>,
  },
];

export const itTeamMenuItems: INavigationItem[] = [
  {
    id: 'home',
    name: 'Home',
    icon: DashboardIcon,
    isHome: true,
  },
  {
    id: 'orders',
    name: 'Orders',
    icon: CartIcon,
    getContent: () => <AllOrders />,
  },
  {
    id: 'business',
    name: 'Business',
    icon: UserIcon,
    getContent: () => <p>under development</p>,
  },
  {
    id: 'returns',
    name: 'Returns',
    icon: DeliveryReturnIcon,
    getContent: () => <p>under development</p>,
  },
  {
    id: 'inventory',
    name: 'Inventory',
    icon: WarehouseIcon,
    getContent: () => <p>under development</p>,
  },
];

export const planningMenuItems: INavigationItem[] = [
  {
    id: 'home',
    name: 'Home',
    icon: DashboardIcon,
    isHome: true,
  },
  {
    id: 'purchase-orders',
    name: ' Purchase\nOrders',
    icon: CartIcon,
    getContent: () => <p>under development</p>,
    children: [
      {
        id: 'create-purchase-order',
        name: 'Create Purchase Order',
        getContent: () => <p>under development</p>,
      },
      {
        id: 'purchase-shipment-control',
        name: 'Purchase Shipment Control',
        getContent: () => <p>under development</p>,
      },
    ],
  },
  {
    id: 'transfer-order',
    name: 'Transfer\nOrder',
    icon: LeftRightArrowOverlapsIcon,
    getContent: () => <p>under development</p>,
    children: [
      {
        id: 'transfer-order-shipments',
        name: 'Transfer Order Shipments',
        getContent: () => <p>under development</p>,
      },
    ],
  },
  {
    id: 'sales-order',
    name: 'Sales\nOrder',
    icon: DollarInHomeIcon,
    getContent: () => <AllOrders />,
  },
  {
    id: 'vendors',
    name: 'Vendors',
    icon: TwoUserChatIcon,
    getContent: () => <AllOrders />,
  },
  {
    id: 'sourcing-configuration',
    name: 'Sourcing\nConfiguration',
    icon: DbBoxIcon,
    getContent: () => <AllOrders />,
  },
  {
    id: 'reports',
    name: 'Reports',
    icon: PaperOnPadIcon,
    getContent: () => <p>under development</p>,
  },
  {
    id: 'inventory',
    name: 'Inventory',
    icon: WarehouseIcon,
    getContent: () => <p>under development</p>,
  },
];

export const creditControlMenuItems: INavigationItem[] = [
  {
    id: 'home',
    name: 'Home',
    icon: DashboardIcon,
    isHome: true,
  },
  {
    id: 'business',
    name: 'Business',
    icon: UserIcon,
    getContent: () => <p>under development</p>,
    children: [
      {
        id: 'create-business',
        name: 'Create Business',
        getContent: () => <p>under development</p>,
      },
      {
        id: 'business-list',
        name: 'Business List',
        getContent: () => <p>under development</p>,
      },
    ],
  },
  {
    id: 'payments',
    name: 'Payments',
    icon: DollarIcon,
    getContent: () => <AllOrders />,
    children: [
      {
        id: 'create-payment-method',
        name: 'Create Payment Method',
        getContent: () => <p>under development</p>,
      },
    ],
  },
  {
    id: 'reports',
    name: 'Reports',
    icon: PaperOnPadIcon,
    getContent: () => <p>under development</p>,
  },
];

export const insideSalesMenuItems: INavigationItem[] = [
  {
    id: 'home',
    name: 'Home',
    icon: DashboardIcon,
    isHome: true,
  },
  {
    id: 'orders',
    name: 'Orders',
    icon: CartIcon,
    getContent: () => <AllOrders />,
  },
  {
    id: 'business',
    name: 'Business',
    icon: UserIcon,
    getContent: () => <p>under development</p>,
  },
  {
    id: 'returns',
    name: 'Returns',
    icon: DeliveryReturnIcon,
    getContent: () => <p>under development</p>,
  },
  {
    id: 'reports',
    name: 'Reports',
    icon: PaperOnPadIcon,
    getContent: () => <p>under development</p>,
  },
  {
    id: 'inventory',
    name: 'Inventory',
    icon: WarehouseIcon,
    getContent: () => <p>under development</p>,
  },
];

export const getMenuItems = (role: string) => {
  switch (role) {
    case 'call-center':
      return callCenterMenuItems;
    case 'inventory-control':
      return inventoryControlMenuItems;
    case 'it-team':
      return itTeamMenuItems;
    case 'planning':
      return planningMenuItems;
    case 'credit-control':
      return creditControlMenuItems;
    case 'inside-sales':
      return insideSalesMenuItems;
    default:
      return null;
  }
};
