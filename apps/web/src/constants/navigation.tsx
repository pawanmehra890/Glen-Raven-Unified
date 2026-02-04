import React from 'react';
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

// Lazy load tab components
const SearchProduct = React.lazy(
  () => import('@/pages/dashboard/tabs/product-details')
);
const ProductSearchCart = React.lazy(
  () => import('@/pages/dashboard/tabs/product-search-cart')
);

const CreateOrder = React.lazy(
  () => import('@/pages/dashboard/tabs/order-customer-selection')
);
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
const CreateBusiness = React.lazy(
  () => import('@/pages/dashboard/tabs/business/create')
);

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
    id: 'ProductSearchCart',
    name: 'ProductSearchCart',
    icon: CartIcon,
    getContent: () => <ProductSearchCart />,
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
];

export const actionItems: IActionItem[] = [
  {
    id: 'create-order',
    name: 'Create Order',
    icon: CartIcon,
    getContent: () => <CreateOrder />,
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
    getContent: () => <CreateBusiness />,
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
