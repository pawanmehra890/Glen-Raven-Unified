import { lazy } from 'react';
import { INavigationItem } from '@/constants/navigation';
import {
  CartIcon,
  UserIcon,
  DeliveryReturnIcon,
  MultiBoxIcon,
  InvoiceIcon,
  MultipleTickBoxIcon,
  TruckIcon,
  LeftRightArrowOverlapsIcon,
  EyeIcon,
  DeviceUpdateIcon,
  RefreshIcon,
  CreditCardIcon,
  ExportIcon,
} from '@/assets/icons';
import { DoubleTickIcon } from '@/assets/icons/DoubleTick';

// Lazy load tab components
const CreateOrder = lazy(
  () => import('@/pages/dashboard/tabs/order-customer-selection')
);
const CreateBusiness = lazy(
  () => import('@/pages/dashboard/tabs/business/create')
);

export const callCenterActionItems: INavigationItem[] = [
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

export const inventoryControlActionItems: INavigationItem[] = [
  {
    id: 'record-inbound',
    name: 'Record Inbound',
    icon: MultiBoxIcon,
    getContent: () => <p>under development</p>,
  },
  {
    id: 'reverse-logistics',
    name: 'Reverse Logistics',
    icon: DeliveryReturnIcon,
    getContent: () => <p>under development</p>,
  },
  {
    id: 'create-rtv',
    name: 'Create RTV',
    icon: UserIcon,
    getContent: () => <p>under development</p>,
  },
  {
    id: 'resolve-holds',
    name: 'Resolve Holds',
    icon: MultipleTickBoxIcon,
    getContent: () => <p>under development</p>,
  },
];

export const itTeamActionItems: INavigationItem[] = [];

export const planningActionItems: INavigationItem[] = [
  {
    id: 'create-po',
    name: 'Create PO',
    icon: MultiBoxIcon,
    getContent: () => <p>under development</p>,
  },
  {
    id: 'create-to',
    name: 'Create TO',
    icon: LeftRightArrowOverlapsIcon,
    getContent: () => <p>under development</p>,
  },
  {
    id: 'review-orders',
    name: 'Review Orders',
    icon: EyeIcon,
    getContent: () => <p>under development</p>,
  },
  {
    id: 'allocate-stocks',
    name: 'Allocate Stocks',
    icon: MultipleTickBoxIcon,
    getContent: () => <p>under development</p>,
  },
  {
    id: 'update-sourcing-rules',
    name: 'Update Sourcing Rules',
    icon: DeviceUpdateIcon,
    getContent: () => <p>under development</p>,
  },
];

export const creditControlActionItems: INavigationItem[] = [
  {
    id: 'review-new-business',
    name: 'Review New Business',
    icon: UserIcon,
    getContent: () => <p>under development</p>,
  },
  {
    id: 'resolve-hold',
    name: 'Resolve Hold',
    icon: DoubleTickIcon,
    getContent: () => <p>under development</p>,
  },
  {
    id: 'retry-payment',
    name: 'Retry Payment',
    icon: RefreshIcon,
    getContent: () => <p>under development</p>,
  },
  {
    id: 'assign-credit-limit',
    name: 'Assign Credit limit',
    icon: CreditCardIcon,
    getContent: () => <p>under development</p>,
  },
  {
    id: 'export-hold-orders',
    name: 'Export Hold Orders',
    icon: ExportIcon,
    getContent: () => <p>under development</p>,
  },
];

export const insideSalesActionItems: INavigationItem[] = [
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
    id: 'initiate-refund',
    name: 'Initiate Refund',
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
];

export const getActionItems = (role: string) => {
  switch (role) {
    case 'call-center':
      return callCenterActionItems;
    case 'inventory-control':
      return inventoryControlActionItems;
    case 'it-team':
      return itTeamActionItems;
    case 'planning':
      return planningActionItems;
    case 'credit-control':
      return creditControlActionItems;
    case 'inside-sales':
      return insideSalesActionItems;
    default:
      return null;
  }
};
