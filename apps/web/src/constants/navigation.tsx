import React from 'react';
import {
  DashboardIcon,
  CartIcon,
  DeliveryReturnIcon,
  WarehouseIcon,
} from '@/assets/icons';
import { SvgIconProps } from '@glen-raven/shared';

export interface INavigationItem {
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

// menu items
export {
  callCenterMenuItems,
  inventoryControlMenuItems,
  itTeamMenuItems,
  planningMenuItems,
  creditControlMenuItems,
  insideSalesMenuItems,
  getMenuItems,
} from '@/constants/menuItems';

// action items
export {
  callCenterActionItems,
  inventoryControlActionItems,
  itTeamActionItems,
  planningActionItems,
  creditControlActionItems,
  insideSalesActionItems,
  getActionItems,
} from '@/constants/actionItems';
