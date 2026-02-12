import { INavigationItem } from '@/constants/navigation';
import {
  useCreateOrderItem,
  useCreateBusinessItem,
  useCreateReturnItem,
  useEditOrderItem,
  useOrderSummaryItem,
  useOrderLineItem,
  useBusinessListItem,
  useReturnSummaryItem,
  useInventoryConsoleItem,
  useAdjustInventoryItem,
  useCreatePurchaseOrderItem,
  usePurchaseShipmentControlItem,
  useTransferOrderShipmentsItem,
  useCreatePaymentMethodItem,
  useHomeItem,
  useOrdersItem,
  useBusinessItem,
  useReturnsItem,
  useInventoryItem,
  useQuoteCreationItem,
  useSearchProductItem,
  usePurchaseOrdersItem,
  useTransferOrderItem,
  useSalesOrderItem,
  useVendorsItem,
  useSourcingConfigurationItem,
  useReportsItem,
  usePaymentsItem,
} from '@/hooks/useItems';

/**
 * Hook to get menu items for Call Center role
 */
export const useCallCenterMenuItems = (): INavigationItem[] => {
  const home = useHomeItem();

  // Orders with all children
  const orders = {
    ...useOrdersItem(),
    children: [
      useCreateOrderItem(true),
      useEditOrderItem(),
      useOrderSummaryItem(),
      useOrderLineItem(),
    ],
  };

  // Business with children
  const business = {
    ...useBusinessItem(),
    children: [useCreateBusinessItem(true), useBusinessListItem()],
  };

  // Returns with children
  const returns = {
    ...useReturnsItem(),
    children: [useCreateReturnItem(true), useReturnSummaryItem()],
  };

  // Inventory with children
  const inventory = {
    ...useInventoryItem(),
    children: [useInventoryConsoleItem(), useAdjustInventoryItem()],
  };

  const quoteCreation = useQuoteCreationItem();
  const searchProduct = useSearchProductItem();

  return [
    home,
    orders,
    business,
    returns,
    inventory,
    quoteCreation,
    searchProduct,
  ];
};

/**
 * Hook to get menu items for Inventory Control role
 */
export const useInventoryControlMenuItems = (): INavigationItem[] => {
  const home = useHomeItem();

  // Inventory with children
  const inventory = {
    ...useInventoryItem(),
    children: [useInventoryConsoleItem(), useAdjustInventoryItem()],
  };

  return [home, inventory];
};

/**
 * Hook to get menu items for IT Team role
 */
export const useItTeamMenuItems = (): INavigationItem[] => {
  const home = useHomeItem();

  // Items without children for IT Team
  const orders = useOrdersItem();
  const business = useBusinessItem();
  const returns = useReturnsItem();
  const inventory = useInventoryItem();

  return [home, orders, business, returns, inventory];
};

/**
 * Hook to get menu items for Planning role
 */
export const usePlanningMenuItems = (): INavigationItem[] => {
  const home = useHomeItem();
  const purchaseOrders = {
    ...usePurchaseOrdersItem(),
    children: [useCreatePurchaseOrderItem(), usePurchaseShipmentControlItem()],
  };
  const transferOrder = {
    ...useTransferOrderItem(),
    children: [useTransferOrderShipmentsItem()],
  };
  const salesOrder = useSalesOrderItem();
  const vendors = useVendorsItem();
  const sourcingConfiguration = useSourcingConfigurationItem();
  const reports = useReportsItem();

  // Inventory with children
  const inventory = {
    ...useInventoryItem(),
    children: [useInventoryConsoleItem(), useAdjustInventoryItem()],
  };

  return [
    home,
    purchaseOrders,
    transferOrder,
    salesOrder,
    vendors,
    sourcingConfiguration,
    reports,
    inventory,
  ];
};

/**
 * Hook to get menu items for Credit Control role
 */
export const useCreditControlMenuItems = (): INavigationItem[] => {
  const home = useHomeItem();

  // Business with children
  const business = {
    ...useBusinessItem(),
    children: [useCreateBusinessItem(true), useBusinessListItem()],
  };

  const payments = {
    ...usePaymentsItem(),
    children: [useCreatePaymentMethodItem()],
  };
  const reports = useReportsItem();

  return [home, business, payments, reports];
};

/**
 * Hook to get menu items for Inside Sales role
 */
export const useInsideSalesMenuItems = (): INavigationItem[] => {
  const home = useHomeItem();

  // Orders with children
  const orders = {
    ...useOrdersItem(),
    children: [
      useCreateOrderItem(true),
      useEditOrderItem(),
      useOrderSummaryItem(),
      useOrderLineItem(),
    ],
  };

  // Business with children
  const business = {
    ...useBusinessItem(),
    children: [useCreateBusinessItem(true), useBusinessListItem()],
  };

  // Returns with children
  const returns = {
    ...useReturnsItem(),
    children: [useCreateReturnItem(true), useReturnSummaryItem()],
  };

  const reports = useReportsItem();

  // Inventory with children
  const inventory = {
    ...useInventoryItem(),
    children: [useInventoryConsoleItem(), useAdjustInventoryItem()],
  };

  return [home, orders, business, returns, reports, inventory];
};

/**
 * Hook to get menu items based on user role
 */
export const useMenuItems = (role: string): INavigationItem[] | null => {
  const callCenterItems = useCallCenterMenuItems();
  const inventoryControlItems = useInventoryControlMenuItems();
  const itTeamItems = useItTeamMenuItems();
  const planningItems = usePlanningMenuItems();
  const creditControlItems = useCreditControlMenuItems();
  const insideSalesItems = useInsideSalesMenuItems();

  switch (role) {
    case 'call-center':
      return callCenterItems;
    case 'inventory-control':
      return inventoryControlItems;
    case 'it-team':
      return itTeamItems;
    case 'planning':
      return planningItems;
    case 'credit-control':
      return creditControlItems;
    case 'inside-sales':
      return insideSalesItems;
    default:
      return null;
  }
};
