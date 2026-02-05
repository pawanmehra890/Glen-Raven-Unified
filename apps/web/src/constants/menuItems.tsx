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
const AllCustomers = lazy(() => import('@/pages/dashboard/tabs/customers'));
const SearchProduct = lazy(
  () => import('@/pages/dashboard/tabs/product-details')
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
  },
  {
    id: 'business',
    name: 'Business',
    icon: DashboardIcon,
    getContent: () => <AllCustomers />,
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
  {
    id: 'quote-creation',
    name: 'Quote\nCreation',
    icon: DollarFileIcon,
    getContent: () => <p>under development</p>,
  },
  {
    id: 'search-product',
    name: 'Search Product',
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
    id: 'orders',
    name: 'Orders',
    icon: CartIcon,
    getContent: () => <AllOrders />,
  },
  {
    id: 'transfer-order',
    name: 'Transfer\nOrder',
    icon: LeftRightArrowOverlapsIcon,
    getContent: () => <AllOrders />,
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
  },
  {
    id: 'payments',
    name: 'Payments',
    icon: DollarIcon,
    getContent: () => <AllOrders />,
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
