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
  DashboardIcon,
  WarehouseIcon,
  DollarFileIcon,
  BoxSearchIcon,
  DollarInHomeIcon,
  TwoUserChatIcon,
  DbBoxIcon,
  PaperOnPadIcon,
  DollarIcon,
} from '@/assets/icons';
import { DoubleTickIcon } from '@/assets/icons/DoubleTick';
import {
  getBffAuthPayload,
  useAuthStore,
  useCreateDraftOrder,
} from '@glen-raven/shared';
import { useOrderDataStore } from '@glen-raven/shared/stores/order';
import { getTabContent } from '@/utils/tabContentMap';

// Lazy load tab components
const CreateBusiness = lazy(
  () => import('@/pages/dashboard/tabs/business/create')
);
const AllOrders = lazy(() => import('@/pages/dashboard/tabs/orders/all'));
const AllBusiness = lazy(
  () => import('@/pages/dashboard/tabs/business/all-list')
);
const SearchProduct = lazy(
  () => import('@/pages/dashboard/tabs/orders/create/product-search-cart')
);

/**
 * Individual action item hooks
 * These can be reused across different roles and contexts
 */

/**
 * Hook for create order item
 * @param asChild - If true, returns child menu format (no icon, simple name)
 */
function buildCreateDraftOrderPayload() {
  const { loginId, userToken } = useAuthStore.getState();

  return {
    DisplayLocalizedFieldInLocale: 'en_US_EST',
    DocumentType: '0001',
    DraftOrderFlag: 'Y',
    EnterpriseCode: 'TV',
    EntryType: 'Call Center',
    IgnoreOrdering: 'Y',
    ValidateItem: 'N',
    PriceInfo: { Currency: 'USD' as const },
    loginid: loginId ?? '',
    token: userToken ?? '',
  };
}

export const useCreateOrderItem = (asChild = false): INavigationItem => {
  const { mutateAsync: createDraftOrder, isSubmitting: isCreatingOrder } =
    useCreateDraftOrder();
  const addOrder = useOrderDataStore(s => s.addOrder);
  const setCurrentOrderId = useOrderDataStore(s => s.setCurrentOrderId);
  const setCustomerSelectForOrder = useOrderDataStore(
    s => s.setCustomerSelectForOrder
  );
  const setDraftOrderResponseForOrder = useOrderDataStore(
    s => s.setDraftOrderResponseForOrder
  );

  return {
    id: 'create-order',
    name: asChild ? 'Create Order' : 'Create\nOrder',
    ...(asChild ? {} : { icon: CartIcon }),
    loading: isCreatingOrder,
    disabled: isCreatingOrder,
    onClick: async addTab => {
      try {
        const response = await createDraftOrder(buildCreateDraftOrderPayload());
        const order = response.Order;
        const orderHeaderKey = order.OrderHeaderKey ?? '';
        const orderNo = order.OrderNo ?? orderHeaderKey;
        const tabId = `draft-order-${orderNo}`;
        const tabContent = getTabContent(tabId);

        addOrder(orderNo);
        setCustomerSelectForOrder(orderNo, {}); // customer data only; order metadata in draftOrderApiResponse
        setDraftOrderResponseForOrder(
          orderNo,
          order as Record<string, unknown>
        );
        setCurrentOrderId(orderNo);

        addTab({
          id: tabId,
          title: `Draft Order #${orderNo}`,
          content: tabContent || undefined,
          data: {
            OrderHeaderKey: orderHeaderKey,
            OrderNo: orderNo,
            OrderDate: order.OrderDate,
            DocumentType: order.DocumentType ?? '0001',
            EnterpriseCode: order.EnterpriseCode ?? 'TV',
            DraftOrderFlag: order.DraftOrderFlag ?? 'Y',
          },
        });
      } catch (error) {
        console.error('Failed to create draft order:', error);
        if (shouldBypassApiOnFailure()) {
          const ts = Date.now();
          const orderNo = `Y${ts.toString().slice(-9)}`;
          const orderHeaderKey = `DRAFT-${ts}`;
          const tabId = `draft-order-${orderNo}`;
          const tabContent = getTabContent(tabId);
          const fallbackOrder = {
            OrderHeaderKey: orderHeaderKey,
            OrderNo: orderNo,
            OrderDate: new Date().toISOString(),
            DocumentType: '0001',
            EnterpriseCode: 'TV',
            DraftOrderFlag: 'Y',
          };
          addOrder(orderNo);
          setCustomerSelectForOrder(orderNo, {});
          setDraftOrderResponseForOrder(
            orderNo,
            fallbackOrder as Record<string, unknown>
          );
          setCurrentOrderId(orderNo);
          addTab({
            id: tabId,
            title: `Draft Order #${orderNo}`,
            content: tabContent || undefined,
            data: {
              OrderHeaderKey: orderHeaderKey,
              OrderNo: orderNo,
              OrderDate: fallbackOrder.OrderDate,
              DocumentType: fallbackOrder.DocumentType,
              EnterpriseCode: fallbackOrder.EnterpriseCode,
              DraftOrderFlag: fallbackOrder.DraftOrderFlag,
            },
          });
        }
      }
    },
  };
};

/**
 * Hook for create return item
 * @param asChild - If true, returns child menu format (no icon, simple name)
 */
export const useCreateReturnItem = (asChild = false): INavigationItem => {
  return {
    id: 'create-return',
    name: asChild ? 'Create Return' : 'Create\nReturn',
    ...(asChild ? {} : { icon: DeliveryReturnIcon }),
    onClick: addTab => {
      addTab({
        id: 'create-return',
        title: 'Create Return',
        content: <p>under development</p>,
      });
    },
  };
};

/**
 * Hook for create business item
 * @param asChild - If true, returns child menu format (no icon, simple name)
 */
export const useCreateBusinessItem = (asChild = false): INavigationItem => {
  return {
    id: 'create-business',
    name: asChild ? 'Create Business' : 'Create\nBusiness',
    ...(asChild ? {} : { icon: UserIcon }),
    onClick: addTab => {
      addTab({
        id: 'create-business',
        title: 'Create Business',
        content: <CreateBusiness />,
      });
    },
  };
};

/**
 * Hook for resolve holds item
 */
export const useResolveHoldsItem = (): INavigationItem => {
  return {
    id: 'resolve-holds',
    name: 'Resolve\nHolds',
    icon: MultipleTickBoxIcon,
    onClick: addTab => {
      addTab({
        id: 'resolve-holds',
        title: 'Resolve Holds',
        content: <p>under development</p>,
      });
    },
  };
};

/**
 * Hook for find invoice item
 */
export const useFindInvoiceItem = (): INavigationItem => {
  return {
    id: 'find-invoice',
    name: 'Find\nInvoice',
    icon: InvoiceIcon,
    onClick: addTab => {
      addTab({
        id: 'find-invoice',
        title: 'Find Invoice',
        content: <p>under development</p>,
      });
    },
  };
};

/**
 * Hook for draft orders item
 */
export const useDraftOrdersItem = (): INavigationItem => {
  return {
    id: 'draft-orders',
    name: 'Draft\nOrders',
    icon: MultiBoxIcon,
    onClick: addTab => {
      addTab({
        id: 'draft-orders',
        title: 'Draft Orders',
        content: <p>under development</p>,
      });
    },
  };
};

/**
 * Hook for track shipment item
 */
export const useTrackShipmentItem = (): INavigationItem => {
  return {
    id: 'track-shipment',
    name: 'Track\nShipment',
    icon: TruckIcon,
    onClick: addTab => {
      addTab({
        id: 'track-shipment',
        title: 'Track Shipment',
        content: <p>under development</p>,
      });
    },
  };
};

/**
 * Hook for record inbound item
 */
export const useRecordInboundItem = (): INavigationItem => {
  return {
    id: 'record-inbound',
    name: 'Record\nInbound',
    icon: MultiBoxIcon,
    onClick: addTab => {
      addTab({
        id: 'record-inbound',
        title: 'Record Inbound',
        content: <p>under development</p>,
      });
    },
  };
};

/**
 * Hook for reverse logistics item
 */
export const useReverseLogisticsItem = (): INavigationItem => {
  return {
    id: 'reverse-logistics',
    name: 'Reverse\nLogistics',
    icon: DeliveryReturnIcon,
    onClick: addTab => {
      addTab({
        id: 'reverse-logistics',
        title: 'Reverse Logistics',
        content: <p>under development</p>,
      });
    },
  };
};

/**
 * Hook for create RTV item
 */
export const useCreateRtvItem = (): INavigationItem => {
  return {
    id: 'create-rtv',
    name: 'Create\nRTV',
    icon: UserIcon,
    onClick: addTab => {
      addTab({
        id: 'create-rtv',
        title: 'Create RTV',
        content: <p>under development</p>,
      });
    },
  };
};

/**
 * Hook for create PO item
 */
export const useCreatePoItem = (): INavigationItem => {
  return {
    id: 'create-po',
    name: 'Create\nPO',
    icon: MultiBoxIcon,
    onClick: addTab => {
      addTab({
        id: 'create-po',
        title: 'Create PO',
        content: <p>under development</p>,
      });
    },
  };
};

/**
 * Hook for create TO item
 */
export const useCreateToItem = (): INavigationItem => {
  return {
    id: 'create-to',
    name: 'Create\nTO',
    icon: LeftRightArrowOverlapsIcon,
    onClick: addTab => {
      addTab({
        id: 'create-to',
        title: 'Create TO',
        content: <p>under development</p>,
      });
    },
  };
};

/**
 * Hook for review orders item
 */
export const useReviewOrdersItem = (): INavigationItem => {
  return {
    id: 'review-orders',
    name: 'Review\nOrders',
    icon: EyeIcon,
    onClick: addTab => {
      addTab({
        id: 'review-orders',
        title: 'Review Orders',
        content: <p>under development</p>,
      });
    },
  };
};

/**
 * Hook for allocate stocks item
 */
export const useAllocateStocksItem = (): INavigationItem => {
  return {
    id: 'allocate-stocks',
    name: 'Allocate\nStocks',
    icon: MultipleTickBoxIcon,
    onClick: addTab => {
      addTab({
        id: 'allocate-stocks',
        title: 'Allocate Stocks',
        content: <p>under development</p>,
      });
    },
  };
};

/**
 * Hook for update sourcing rules item
 */
export const useUpdateSourcingRulesItem = (): INavigationItem => {
  return {
    id: 'update-sourcing-rules',
    name: 'Update\nSourcing\nRules',
    icon: DeviceUpdateIcon,
    onClick: addTab => {
      addTab({
        id: 'update-sourcing-rules',
        title: 'Update Sourcing Rules',
        content: <p>under development</p>,
      });
    },
  };
};

/**
 * Hook for review new business item
 */
export const useReviewNewBusinessItem = (): INavigationItem => {
  return {
    id: 'review-new-business',
    name: 'Review\nNew\nBusiness',
    icon: UserIcon,
    onClick: addTab => {
      addTab({
        id: 'review-new-business',
        title: 'Review New Business',
        content: <p>under development</p>,
      });
    },
  };
};

/**
 * Hook for resolve hold item
 */
export const useResolveHoldItem = (): INavigationItem => {
  return {
    id: 'resolve-hold',
    name: 'Resolve\nHold',
    icon: DoubleTickIcon,
    onClick: addTab => {
      addTab({
        id: 'resolve-hold',
        title: 'Resolve Hold',
        content: <p>under development</p>,
      });
    },
  };
};

/**
 * Hook for retry payment item
 */
export const useRetryPaymentItem = (): INavigationItem => {
  return {
    id: 'retry-payment',
    name: 'Retry\nPayment',
    icon: RefreshIcon,
    onClick: addTab => {
      addTab({
        id: 'retry-payment',
        title: 'Retry Payment',
        content: <p>under development</p>,
      });
    },
  };
};

/**
 * Hook for assign credit limit item
 */
export const useAssignCreditLimitItem = (): INavigationItem => {
  return {
    id: 'assign-credit-limit',
    name: 'Assign\nCredit\nLimit',
    icon: CreditCardIcon,
    onClick: addTab => {
      addTab({
        id: 'assign-credit-limit',
        title: 'Assign Credit Limit',
        content: <p>under development</p>,
      });
    },
  };
};

/**
 * Hook for export hold orders item
 */
export const useExportHoldOrdersItem = (): INavigationItem => {
  return {
    id: 'export-hold-orders',
    name: 'Export\nHold\nOrders',
    icon: ExportIcon,
    onClick: addTab => {
      addTab({
        id: 'export-hold-orders',
        title: 'Export Hold Orders',
        content: <p>under development</p>,
      });
    },
  };
};

/**
 * Hook for initiate refund item
 */
export const useInitiateRefundItem = (): INavigationItem => {
  return {
    id: 'initiate-refund',
    name: 'Initiate\nRefund',
    icon: MultiBoxIcon,
    onClick: addTab => {
      addTab({
        id: 'initiate-refund',
        title: 'Initiate Refund',
        content: <p>under development</p>,
      });
    },
  };
};

/**
 * Submenu item hooks (items that appear in dropdown menus)
 */

/**
 * Hook for edit order item
 */
export const useEditOrderItem = () => ({
  id: 'edit-order',
  name: 'Edit Order',
  onClick: (addTab: any) => {
    addTab({
      id: 'edit-order',
      title: 'Edit Order',
      content: <p>under development</p>,
    });
  },
});

/**
 * Hook for order summary item
 */
export const useOrderSummaryItem = () => ({
  id: 'order-summary',
  name: 'Order Summary',
  onClick: (addTab: any) => {
    addTab({
      id: 'order-summary',
      title: 'Order Summary',
      content: <p>under development</p>,
    });
  },
});

/**
 * Hook for order line item
 */
export const useOrderLineItem = () => ({
  id: 'order-line',
  name: 'Order Line',
  onClick: (addTab: any) => {
    addTab({
      id: 'order-line',
      title: 'Order Line',
      content: <p>under development</p>,
    });
  },
});

/**
 * Hook for business list item
 */
export const useBusinessListItem = () => ({
  id: 'business-list',
  name: 'Business List',
  onClick: (addTab: any) => {
    addTab({
      id: 'business-list',
      title: 'Business List',
      content: <p>under development</p>,
    });
  },
});

/**
 * Hook for return summary item
 */
export const useReturnSummaryItem = () => ({
  id: 'return-summary',
  name: 'Return Summary',
  onClick: (addTab: any) => {
    addTab({
      id: 'return-summary',
      title: 'Return Summary',
      content: <p>under development</p>,
    });
  },
});

/**
 * Hook for inventory console item
 */
export const useInventoryConsoleItem = () => ({
  id: 'inventory-console',
  name: 'Inventory Console',
  onClick: (addTab: any) => {
    addTab({
      id: 'inventory-console',
      title: 'Inventory Console',
      content: <p>under development</p>,
    });
  },
});

/**
 * Hook for adjust inventory item
 */
export const useAdjustInventoryItem = () => ({
  id: 'adjust-inventory',
  name: 'Adjust Inventory',
  onClick: (addTab: any) => {
    addTab({
      id: 'adjust-inventory',
      title: 'Adjust Inventory',
      content: <p>under development</p>,
    });
  },
});

/**
 * Hook for create purchase order item
 */
export const useCreatePurchaseOrderItem = () => ({
  id: 'create-purchase-order',
  name: 'Create Purchase Order',
  onClick: (addTab: any) => {
    addTab({
      id: 'create-purchase-order',
      title: 'Create Purchase Order',
      content: <p>under development</p>,
    });
  },
});

/**
 * Hook for purchase shipment control item
 */
export const usePurchaseShipmentControlItem = () => ({
  id: 'purchase-shipment-control',
  name: 'Purchase Shipment Control',
  onClick: (addTab: any) => {
    addTab({
      id: 'purchase-shipment-control',
      title: 'Purchase Shipment Control',
      content: <p>under development</p>,
    });
  },
});

/**
 * Hook for transfer order shipments item
 */
export const useTransferOrderShipmentsItem = () => ({
  id: 'transfer-order-shipments',
  name: 'Transfer Order Shipments',
  onClick: (addTab: any) => {
    addTab({
      id: 'transfer-order-shipments',
      title: 'Transfer Order Shipments',
      content: <p>under development</p>,
    });
  },
});

/**
 * Hook for create payment method item
 */
export const useCreatePaymentMethodItem = () => ({
  id: 'create-payment-method',
  name: 'Create Payment Method',
  onClick: (addTab: any) => {
    addTab({
      id: 'create-payment-method',
      title: 'Create Payment Method',
      content: <p>under development</p>,
    });
  },
});

/**
 * Parent navigation item hooks
 */

/**
 * Hook for home item
 */
export const useHomeItem = (): INavigationItem => {
  return {
    id: 'home',
    name: 'Home',
    icon: DashboardIcon,
    isHome: true,
  };
};

/**
 * Hook for orders item
 */
export const useOrdersItem = (): INavigationItem => {
  return {
    id: 'orders',
    name: 'Orders',
    icon: CartIcon,
    onClick: addTab => {
      addTab({
        id: 'orders',
        title: 'Orders',
        content: <AllOrders />,
      });
    },
  };
};

/**
 * Hook for business item
 */
export const useBusinessItem = (): INavigationItem => {
  return {
    id: 'business',
    name: 'Business',
    icon: UserIcon,
    onClick: addTab => {
      addTab({
        id: 'business',
        title: 'Business',
        content: <AllBusiness />,
      });
    },
  };
};

/**
 * Hook for returns item
 */
export const useReturnsItem = (): INavigationItem => {
  return {
    id: 'returns',
    name: 'Returns',
    icon: DeliveryReturnIcon,
    onClick: addTab => {
      addTab({
        id: 'returns',
        title: 'Returns',
        content: <p>under development</p>,
      });
    },
  };
};

/**
 * Hook for inventory item
 */
export const useInventoryItem = (): INavigationItem => {
  return {
    id: 'inventory',
    name: 'Inventory',
    icon: WarehouseIcon,
    onClick: addTab => {
      addTab({
        id: 'inventory',
        title: 'Inventory',
        content: <p>under development</p>,
      });
    },
  };
};

/**
 * Hook for quote creation item
 */
export const useQuoteCreationItem = (): INavigationItem => {
  return {
    id: 'quote-creation',
    name: 'Quote\nCreation',
    icon: DollarFileIcon,
    onClick: addTab => {
      addTab({
        id: 'quote-creation',
        title: 'Quote Creation',
        content: <p>under development</p>,
      });
    },
  };
};

/**
 * Hook for search product item
 */
export const useSearchProductItem = (): INavigationItem => {
  return {
    id: 'search-product',
    name: 'Search\nProduct',
    icon: BoxSearchIcon,
    onClick: addTab => {
      addTab({
        id: 'search-product',
        title: 'Search Product',
        content: <SearchProduct />,
      });
    },
  };
};

/**
 * Hook for purchase orders item
 */
export const usePurchaseOrdersItem = (): INavigationItem => {
  return {
    id: 'purchase-orders',
    name: ' Purchase\nOrders',
    icon: CartIcon,
    onClick: addTab => {
      addTab({
        id: 'purchase-orders',
        title: 'Purchase Orders',
        content: <p>under development</p>,
      });
    },
  };
};

/**
 * Hook for transfer order item
 */
export const useTransferOrderItem = (): INavigationItem => {
  return {
    id: 'transfer-order',
    name: 'Transfer\nOrder',
    icon: LeftRightArrowOverlapsIcon,
    onClick: addTab => {
      addTab({
        id: 'transfer-order',
        title: 'Transfer Order',
        content: <p>under development</p>,
      });
    },
  };
};

/**
 * Hook for sales order item
 */
export const useSalesOrderItem = (): INavigationItem => {
  return {
    id: 'sales-order',
    name: 'Sales\nOrder',
    icon: DollarInHomeIcon,
    onClick: addTab => {
      addTab({
        id: 'sales-order',
        title: 'Sales Order',
        content: <AllOrders />,
      });
    },
  };
};

/**
 * Hook for vendors item
 */
export const useVendorsItem = (): INavigationItem => {
  return {
    id: 'vendors',
    name: 'Vendors',
    icon: TwoUserChatIcon,
    onClick: addTab => {
      addTab({
        id: 'vendors',
        title: 'Vendors',
        content: <AllOrders />,
      });
    },
  };
};

/**
 * Hook for sourcing configuration item
 */
export const useSourcingConfigurationItem = (): INavigationItem => {
  return {
    id: 'sourcing-configuration',
    name: 'Sourcing\nConfiguration',
    icon: DbBoxIcon,
    onClick: addTab => {
      addTab({
        id: 'sourcing-configuration',
        title: 'Sourcing Configuration',
        content: <AllOrders />,
      });
    },
  };
};

/**
 * Hook for reports item
 */
export const useReportsItem = (): INavigationItem => {
  return {
    id: 'reports',
    name: 'Reports',
    icon: PaperOnPadIcon,
    onClick: addTab => {
      addTab({
        id: 'reports',
        title: 'Reports',
        content: <p>under development</p>,
      });
    },
  };
};

/**
 * Hook for payments item
 */
export const usePaymentsItem = (): INavigationItem => {
  return {
    id: 'payments',
    name: 'Payments',
    icon: DollarIcon,
    onClick: addTab => {
      addTab({
        id: 'payments',
        title: 'Payments',
        content: <AllOrders />,
      });
    },
  };
};
