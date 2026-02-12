import { INavigationItem } from '@/constants/navigation';
import {
  useCreateOrderItem,
  useCreateReturnItem,
  useCreateBusinessItem,
  useResolveHoldsItem,
  useFindInvoiceItem,
  useDraftOrdersItem,
  useTrackShipmentItem,
  useRecordInboundItem,
  useReverseLogisticsItem,
  useCreateRtvItem,
  useCreatePoItem,
  useCreateToItem,
  useReviewOrdersItem,
  useAllocateStocksItem,
  useUpdateSourcingRulesItem,
  useReviewNewBusinessItem,
  useResolveHoldItem,
  useRetryPaymentItem,
  useAssignCreditLimitItem,
  useExportHoldOrdersItem,
  useInitiateRefundItem,
} from '@/hooks/useItems';

/**
 * Hook to get action items with API call functionality
 */
export const useCallCenterActionItems = (): INavigationItem[] => {
  const createOrderItem = useCreateOrderItem();
  const createReturnItem = useCreateReturnItem();
  const createBusinessItem = useCreateBusinessItem();
  const draftOrdersItem = useDraftOrdersItem();
  const findInvoiceItem = useFindInvoiceItem();
  const resolveHoldsItem = useResolveHoldsItem();
  const trackShipmentItem = useTrackShipmentItem();

  return [
    createOrderItem,
    createReturnItem,
    createBusinessItem,
    draftOrdersItem,
    findInvoiceItem,
    resolveHoldsItem,
    trackShipmentItem,
  ];
};

export const useInventoryControlActionItems = (): INavigationItem[] => {
  const recordInboundItem = useRecordInboundItem();
  const reverseLogisticsItem = useReverseLogisticsItem();
  const createRtvItem = useCreateRtvItem();
  const resolveHoldsItem = useResolveHoldsItem();

  return [
    recordInboundItem,
    reverseLogisticsItem,
    createRtvItem,
    resolveHoldsItem,
  ];
};

export const useItTeamActionItems = (): INavigationItem[] => {
  return [];
};

export const usePlanningActionItems = (): INavigationItem[] => {
  const createPoItem = useCreatePoItem();
  const createToItem = useCreateToItem();
  const reviewOrdersItem = useReviewOrdersItem();
  const allocateStocksItem = useAllocateStocksItem();
  const updateSourcingRulesItem = useUpdateSourcingRulesItem();

  return [
    createPoItem,
    createToItem,
    reviewOrdersItem,
    allocateStocksItem,
    updateSourcingRulesItem,
  ];
};

export const useCreditControlActionItems = (): INavigationItem[] => {
  const reviewNewBusinessItem = useReviewNewBusinessItem();
  const resolveHoldItem = useResolveHoldItem();
  const retryPaymentItem = useRetryPaymentItem();
  const assignCreditLimitItem = useAssignCreditLimitItem();
  const exportHoldOrdersItem = useExportHoldOrdersItem();

  return [
    reviewNewBusinessItem,
    resolveHoldItem,
    retryPaymentItem,
    assignCreditLimitItem,
    exportHoldOrdersItem,
  ];
};

export const useInsideSalesActionItems = (): INavigationItem[] => {
  const createOrderItem = useCreateOrderItem();
  const createReturnItem = useCreateReturnItem();
  const createBusinessItem = useCreateBusinessItem();
  const initiateRefundItem = useInitiateRefundItem();
  const findInvoiceItem = useFindInvoiceItem();
  const resolveHoldsItem = useResolveHoldsItem();

  return [
    createOrderItem,
    createReturnItem,
    createBusinessItem,
    initiateRefundItem,
    findInvoiceItem,
    resolveHoldsItem,
  ];
};

/**
 * Hook to get action items based on user role
 */
export const useActionItems = (role: string): INavigationItem[] | null => {
  const callCenterItems = useCallCenterActionItems();
  const inventoryControlItems = useInventoryControlActionItems();
  const itTeamItems = useItTeamActionItems();
  const planningItems = usePlanningActionItems();
  const creditControlItems = useCreditControlActionItems();
  const insideSalesItems = useInsideSalesActionItems();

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
