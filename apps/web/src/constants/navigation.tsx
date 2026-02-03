import {
  DashboardIcon,
  CartIcon,
  UserIcon,
  DeliveryReturnIcon,
  WarehouseIcon,
  DollarFileIcon,
  BoxSearchIcon,
  MultiBoxIcon,
  InvoiceIcon,
  MultipleTickBoxIcon,
  TruckIcon,
} from '@/assets/icons';
import { SvgIconProps } from '@glen-raven/shared';
import AllOrders from '@/pages/dashboard/tabs/orders/order-table';

import OrderTracking from '@/pages/dashboard/tabs/order-tracking';
import AllCustomers from '@/pages/dashboard/tabs/customers';
import OrderLines from '@/pages/dashboard/tabs/order-lines';
import SearchProduct from '@/pages/dashboard/tabs/search-product';
export interface IMenuItem {
  id: string;
  name: string;
  icon: React.ComponentType<SvgIconProps>;
  isHome?: boolean;
  getContent?: () => React.ReactNode;
}

export interface IActionItem {
  id: string;
  name: string;
  icon: React.ComponentType<SvgIconProps>;
  isHome?: boolean;
  getContent?: () => React.ReactNode;
}

export interface IDrawerMenuItem {
  id: string;
  name: string;
  icon: React.ComponentType<SvgIconProps>;
  getContent?: () => React.ReactNode;
  children?: {
    id: string;
    name: string;
    getContent?: () => React.ReactNode;
  }[];
}

export const menuItems: IMenuItem[] = [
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
    id: 'ordertracking',
    name: 'Orders Tracking',
    icon: DashboardIcon,
    getContent: () => <OrderTracking />,
  },
  {
    id: 'customers',
    name: 'Customers',
    icon: DashboardIcon,
    getContent: () => <AllCustomers />,
  },
  {
    id: 'order-lines',
    name: 'Order Lines',
    icon: DashboardIcon,
    getContent: () => <OrderLines />,
  },
  {
    id: 'search-product',
    name: 'Search Product',
    icon: BoxSearchIcon,
    getContent: () => <SearchProduct />,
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
    getContent: () => <p>under development</p>,
  },
];

export const actionItems: IActionItem[] = [
  {
    id: 'create-order',
    name: 'Create Order',
    icon: CartIcon,
    getContent: () => <p>under development</p>,
  },
  {
    id: 'create-return',
    name: 'Create Return',
    icon: DeliveryReturnIcon,
    getContent: () => <p>under development</p>,
  },
  {
    id: 'create-business',
    name: 'Create Business',
    icon: UserIcon,
    getContent: () => <p>under development</p>,
  },
  {
    id: 'draft-orders',
    name: 'Draft Orders',
    icon: MultiBoxIcon,
    getContent: () => <p>under development</p>,
  },
  {
    id: 'find-invoice',
    name: 'Find Invoice',
    icon: InvoiceIcon,
    getContent: () => <p>under development</p>,
  },
  {
    id: 'resolve-holds',
    name: 'Resolve Holds',
    icon: MultipleTickBoxIcon,
    getContent: () => <p>under development</p>,
  },
  {
    id: 'track-shipment',
    name: 'Track Shipment',
    icon: TruckIcon,
    getContent: () => <p>under development</p>,
  },
];

export const drawerMenuItems: IDrawerMenuItem[] = [
  {
    id: 'home',
    name: 'Home',
    icon: DashboardIcon,
  },
  {
    id: 'orders',
    name: 'Orders',
    icon: CartIcon,
    // getContent: () => <AllOrders />,
  },
  {
    id: 'customers',
    name: 'Customers',
    icon: DashboardIcon,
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
    name: 'Quote Creation',
    icon: DashboardIcon,
    getContent: () => <p>under development</p>,
  },
  {
    id: 'search-product',
    name: 'Search Product',
    icon: DashboardIcon,
    getContent: () => <p>under development</p>,
  },
];
