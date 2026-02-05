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
    name: 'Create\nOrder',
    icon: CartIcon,
    getContent: () => <CreateOrder />,
  },
  {
    id: 'create-return',
    name: 'Create\nReturn',
    icon: DeliveryReturnIcon,
    getContent: () => <p>under development</p>,
  },
  {
    id: 'create-business',
    name: 'Create\nBusiness',
    icon: UserIcon,
    getContent: () => <CreateBusiness />,
  },
  {
    id: 'draft-orders',
    name: 'Draft\nOrders',
    icon: MultiBoxIcon,
    getContent: () => <p>under development</p>,
  },
  {
    id: 'find-invoice',
    name: 'Find\nInvoice',
    icon: InvoiceIcon,
    getContent: () => <p>under development</p>,
  },
  {
    id: 'resolve-holds',
    name: 'Resolve\nHolds',
    icon: MultipleTickBoxIcon,
    getContent: () => <p>under development</p>,
  },
  {
    id: 'track-shipment',
    name: 'Track\nShipment',
    icon: TruckIcon,
    getContent: () => <p>under development</p>,
  },
];

export const inventoryControlActionItems: INavigationItem[] = [
  {
    id: 'record-inbound',
    name: 'Record\nInbound',
    icon: MultiBoxIcon,
    getContent: () => <p>under development</p>,
  },
  {
    id: 'reverse-logistics',
    name: 'Reverse\nLogistics',
    icon: DeliveryReturnIcon,
    getContent: () => <p>under development</p>,
  },
  {
    id: 'create-rtv',
    name: 'Create\nRTV',
    icon: UserIcon,
    getContent: () => <p>under development</p>,
  },
  {
    id: 'resolve-holds',
    name: 'Resolve\nHolds',
    icon: MultipleTickBoxIcon,
    getContent: () => <p>under development</p>,
  },
];

export const itTeamActionItems: INavigationItem[] = [];

export const planningActionItems: INavigationItem[] = [
  {
    id: 'create-po',
    name: 'Create\nPO',
    icon: MultiBoxIcon,
    getContent: () => <p>under development</p>,
  },
  {
    id: 'create-to',
    name: 'Create\nTO',
    icon: LeftRightArrowOverlapsIcon,
    getContent: () => <p>under development</p>,
  },
  {
    id: 'review-orders',
    name: 'Review\nOrders',
    icon: EyeIcon,
    getContent: () => <p>under development</p>,
  },
  {
    id: 'allocate-stocks',
    name: 'Allocate\nStocks',
    icon: MultipleTickBoxIcon,
    getContent: () => <p>under development</p>,
  },
  {
    id: 'update-sourcing-rules',
    name: 'Update\nSourcing\nRules',
    icon: DeviceUpdateIcon,
    getContent: () => <p>under development</p>,
  },
];

export const creditControlActionItems: INavigationItem[] = [
  {
    id: 'review-new-business',
    name: 'Review\nNew\nBusiness',
    icon: UserIcon,
    getContent: () => <p>under development</p>,
  },
  {
    id: 'resolve-hold',
    name: 'Resolve\nHold',
    icon: DoubleTickIcon,
    getContent: () => <p>under development</p>,
  },
  {
    id: 'retry-payment',
    name: 'Retry\nPayment',
    icon: RefreshIcon,
    getContent: () => <p>under development</p>,
  },
  {
    id: 'assign-credit-limit',
    name: 'Assign\nCredit\nLimit',
    icon: CreditCardIcon,
    getContent: () => <p>under development</p>,
  },
  {
    id: 'export-hold-orders',
    name: 'Export\nHold\nOrders',
    icon: ExportIcon,
    getContent: () => <p>under development</p>,
  },
];

export const insideSalesActionItems: INavigationItem[] = [
  {
    id: 'create-order',
    name: 'Create\nOrder',
    icon: CartIcon,
    getContent: () => <CreateOrder />,
  },
  {
    id: 'create-return',
    name: 'Create\nReturn',
    icon: DeliveryReturnIcon,
    getContent: () => <p>under development</p>,
  },
  {
    id: 'create-business',
    name: 'Create\nBusiness',
    icon: UserIcon,
    getContent: () => <CreateBusiness />,
  },
  {
    id: 'initiate-refund',
    name: 'Initiate\nRefund',
    icon: MultiBoxIcon,
    getContent: () => <p>under development</p>,
  },
  {
    id: 'find-invoice',
    name: 'Find\nInvoice',
    icon: InvoiceIcon,
    getContent: () => <p>under development</p>,
  },
  {
    id: 'resolve-holds',
    name: 'Resolve\nHolds',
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
