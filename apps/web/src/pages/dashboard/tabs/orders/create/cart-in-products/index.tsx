import { useState, useEffect, useCallback } from 'react';
import { OrderPageHeader } from '@/components/dashboard/order-tracking';
import SearchCommand from '@/components/dashboard/search/search-command';
import {
  ProductSearchCommandCard,
  type ProductSearchItem,
} from '@/components/dashboard/product-cards/product-search-card';
import CartInProduct, {
  type CartInProductItem,
} from '@/components/dashboard/product-cards/cart-in-product';
import CreateOrderRightBar, {
  type CreateOrderTaskItem,
} from '@/components/dashboard/product-cards/create-order-right-bar';
import type { OrderSummaryItem } from '@/components/dashboard/order-tracking/order-summary';
import { useTabsStore, formatQuantityUS } from '@glen-raven/shared';
import { useOrderDataStore } from '@glen-raven/shared/stores/order';
import { useGetCompleteItemList } from '@glen-raven/shared/hooks/orders';
import { getTabContent } from '@/utils/tabContentMap';

import {
  DocumentAddIcon,
  GridIcon,
  DollarIcon,
  DiscountIcon,
  Truck2Icon,
} from '@/assets/icons';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import SpecialServicesModalBase from '@/components/dashboard/modals/create-order/special-services';
import AddHeaderLevelChargesModal from '@/components/dashboard/modals/create-order/add-header-level-charges';
import AddHeaderLevelDiscountsModal from '@/components/dashboard/modals/create-order/add-header-level-discounts';
import SelectCarrierModal from '@/components/dashboard/modals/create-order/select-carrier';
import SummaryModal from '@/components/dashboard/modals/create-order/summary';

// REMOVED: Static productDetail/products - now using API-driven search (same as product-search-cart)

// Base task definitions for right-bar (without behavior)
const baseCreateOrderTasks: Omit<CreateOrderTaskItem, 'onAction'>[] = [
  {
    id: 'special-services',
    title: 'Special Services',
    status: 'Not started',
    icon: <GridIcon className="w-4 h-4" />,
  },
  {
    id: 'charges',
    title: 'Charges',
    status: 'Not started',
    icon: <DollarIcon className="w-4 h-4" />,
  },
  {
    id: 'discounts',
    title: 'Discounts',
    status: 'Not started',
    icon: <DiscountIcon className="w-4 h-4" />,
  },
  {
    id: 'carrier-selection',
    title: 'Carrier Selection',
    status: 'Not started',
    icon: <Truck2Icon className="w-4 h-4" />,
  },
];

const CartInProducts = () => {
  const { activeTabId, updateTabContent, getTabData } = useTabsStore();
  const {
    currentOrderId,
    getCustomerSelect,
    getCartForOrder,
    removeCartItemFromOrder,
    updateCartItemQuantityInOrder,
    getAllocatedLineIds,
    getHeaderTasksDone,
    setAllocationLine,
    markHeaderTaskDoneForOrder,
    getLineChargesForOrder,
    getLineDiscountsForOrder,
    getHeaderSpecialServicesForOrder,
    setHeaderSpecialServicesForOrder,
    getHeaderChargesForOrder,
    setHeaderChargesForOrder,
    getHeaderDiscountsForOrder,
    setHeaderDiscountsForOrder,
    getCarrierSelectionForOrder,
    setCarrierSelectionForOrder,
  } = useOrderDataStore();

  // Use OrderNo as store key (order store is keyed by OrderNo)
  const tabOrderKey = getTabData(activeTabId ?? '')?.OrderNo;
  const orderKey = tabOrderKey ?? currentOrderId ?? '';
  const cartItems = getCartForOrder(orderKey) ?? [];
  const allocatedLineIds = getAllocatedLineIds(orderKey);
  const headerTasksDone = getHeaderTasksDone(orderKey);
  const hasLineCharges = (lineId: string) =>
    (getLineChargesForOrder(orderKey, lineId)?.charges?.length ?? 0) > 0;
  const hasLineDiscounts = (lineId: string) =>
    (getLineDiscountsForOrder(orderKey, lineId)?.discounts?.length ?? 0) > 0;

  const HEADER_TASK_IDS = [
    'special-services',
    'charges',
    'discounts',
    'carrier-selection',
  ] as const;
  const allHeaderTasksDone = HEADER_TASK_IDS.every(id =>
    headerTasksDone.includes(id)
  );

  const customerSelect = currentOrderId
    ? getCustomerSelect(currentOrderId)
    : undefined;
  const customerData = customerSelect?.customer as
    | { customerId?: string }
    | undefined;

  const [productList, setProductList] = useState<ProductSearchItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const MIN_SEARCH_CHARS = 3;

  const buildPayload = useCallback(
    (barCodeData: string) => ({
      GRBFFGetCompleteItem: {
        CallingOrganizationCode: 'TV',
        Currency: 'USD',
        ItemIDQryType: 'FLIKE',
        CustomerInformation: {
          CustomerID: customerData?.customerId || '',
        },
        BarCode: {
          BarCodeData: barCodeData,
          BarCodeDataQryType: 'LIKE',
          BarCodeType: 'Item',
          ContextualInfo: {
            EnterpriseCode: 'TV',
            OrganizationCode: 'TV',
          },
        },
      },
    }),
    [customerData?.customerId]
  );

  const { mutate: fetchProducts, isSubmitting: isLoadingProducts } =
    useGetCompleteItemList({
      onSuccess: response => {
        const products = response.items.map(item => {
          const savings = (item.originalPrice || 0) - (item.currentPrice || 0);
          const savingsPercent =
            item.originalPrice > 0
              ? Math.round((savings / item.originalPrice) * 100)
              : 0;
          return {
            id: item.id,
            productId: item.itemId,
            productName: item.name,
            size: item.size || item.packSize || 'Standard pack',
            colour: item.color || 'N/A',
            currentPriceRange: {
              from: item.currentPrice.toFixed(2),
              to: item.currentPrice.toFixed(2),
            },
            originalPriceRange:
              item.originalPrice > 0
                ? {
                    from: item.originalPrice.toFixed(2),
                    to: item.originalPrice.toFixed(2),
                  }
                : undefined,
            saveAmount: savingsPercent > 0 ? savings.toFixed(2) : undefined,
            savePercentage:
              savingsPercent > 0 ? savingsPercent.toString() : undefined,
            unitLabel: item.unitLabel || item.uom,
            detail: {
              title: item.name,
              sku: item.sku || item.itemId,
              description: item.description,
              sidemarks: item.sidemarks || [],
              mainImage:
                item.images?.[0] ||
                item.imageUrl ||
                'https://via.placeholder.com/800x600',
              thumbnails: item.images || (item.imageUrl ? [item.imageUrl] : []),
              priceTiers: item.priceTiers || [],
              discountLabel:
                savingsPercent > 0 ? `-${savingsPercent}%` : undefined,
              originalPriceRange:
                item.originalPrice > 0
                  ? `$${item.originalPrice.toFixed(2)}`
                  : undefined,
              currentPriceRange: `$${item.currentPrice.toFixed(2)}`,
              unitLabel: item.unitLabel || item.uom,
            },
          };
        });
        setProductList(products as any);
      },
      onError: error => {
        console.error('Error fetching products:', error);
      },
    });

  useEffect(() => {
    const trimmed = searchQuery.trim();
    if (trimmed.length < MIN_SEARCH_CHARS) {
      setProductList([]);
      return;
    }
    const t = setTimeout(() => {
      fetchProducts(buildPayload(trimmed));
    }, 300);
    return () => clearTimeout(t);
  }, [searchQuery, customerData?.customerId, buildPayload]);

  const [editingLineId, setEditingLineId] = useState<string | null>(null);
  const [showSpecialServices, setShowSpecialServices] = useState(false);
  const [showHeaderCharges, setShowHeaderCharges] = useState(false);
  const [showHeaderDiscounts, setShowHeaderDiscounts] = useState(false);
  const [showCarrierSelection, setShowCarrierSelection] = useState(false);
  const [showSummary, setShowSummary] = useState(false);

  type CartItemShape = {
    lineId: string;
    itemId: string;
    itemName: string;
    sku: string;
    color?: string;
    quantity: string;
    unitOfMeasure: string;
    imageUrl?: string;
    listPrice: string;
    currentPrice: string;
    lineTotal: string;
    orderLineKey?: string;
    shipNode?: string;
  };

  // Transform cart items from new store to CartInProductItem format
  const displayCartItems: CartInProductItem[] = cartItems.map(
    (item: Record<string, unknown>) => {
      const c = item as unknown as CartItemShape;
      return {
        id: c.lineId,
        title: c.itemName,
        sku: c.sku,
        color: c.color || 'N/A',
        yardage: formatQuantityUS(c.quantity),
        unitLabel: c.unitOfMeasure,
        imageUrl: c.imageUrl || 'https://via.placeholder.com/400x300',
        discountLabel: undefined,
        originalPrice: `$${c.listPrice}`,
        currentPrice: `$${c.currentPrice}`,
        status: 'In Stock',
        sidemarks: [
          { label: c.sku },
          { label: c.color || 'N/A' },
          { label: 'Sidemarks', icon: <DocumentAddIcon className="w-4 h-4" /> },
          {
            label: 'Line Notes',
            icon: <DocumentAddIcon className="w-4 h-4" />,
          },
        ],
        actionChips: ['Allocation', 'Charge', 'Discounts'],
      };
    }
  );

  // Calculate order summary from cart items
  const subtotal = cartItems.reduce(
    (sum, item: Record<string, unknown>) =>
      sum + parseFloat((item as unknown as CartItemShape).lineTotal || '0'),
    0
  );
  const freight = 40.0; // Static for now
  const tax = subtotal * 0.08; // 8% tax

  const orderSummaryItems: OrderSummaryItem[] = [
    { label: 'Subtotal', value: `$${subtotal.toFixed(2)}` },
    { label: 'Freight', value: `$${freight.toFixed(2)}` },
    { label: 'Tax', value: `$${tax.toFixed(2)}` },
  ];

  // Map base tasks to tasks with behavior; show "Added" + Edit when saved, enable Next only when all done
  const createOrderTasks: CreateOrderTaskItem[] = baseCreateOrderTasks.map(
    task => {
      const isDone = headerTasksDone.includes(task.id);
      const base = {
        ...task,
        status: isDone ? 'Added' : 'Not started',
        actionLabel: isDone ? 'Edit' : 'Add',
      };
      if (task.id === 'special-services') {
        return { ...base, onAction: () => setShowSpecialServices(true) };
      }
      if (task.id === 'charges') {
        return { ...base, onAction: () => setShowHeaderCharges(true) };
      }
      if (task.id === 'discounts') {
        return { ...base, onAction: () => setShowHeaderDiscounts(true) };
      }
      if (task.id === 'carrier-selection') {
        return { ...base, onAction: () => setShowCarrierSelection(true) };
      }
      return base;
    }
  );
  return (
    <>
      <div className="w-full min-h-screen bg-splashbg flex flex-col">
        <OrderPageHeader />
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] h-[calc(100vh-120px)]">
          {/* Left column: content + sticky footer */}
          <div className="flex flex-col overflow-hidden">
            <div className="flex-1 overflow-y-auto">
              {/* Search command + popover results */}
              <div className="px-6 py-4 flex bg-white">
                <div className="w-full max-w-137.5">
                  <SearchCommand<ProductSearchItem>
                    items={productList}
                    CardComponent={ProductSearchCommandCard}
                    value={searchQuery}
                    onChange={setSearchQuery}
                    minLength={MIN_SEARCH_CHARS}
                    meetsMinChars={
                      (searchQuery?.trim()?.length ?? 0) >= MIN_SEARCH_CHARS
                    }
                    isLoading={isLoadingProducts}
                    onSelect={item => {
                      console.log('Selected product', item);
                      const tabId = activeTabId || 'product-search-cart';
                      const content = getTabContent('product-cart-details');

                      if (content && tabId) {
                        updateTabContent(tabId, content);
                      }
                    }}
                    filterFn={() => true}
                    placeholder={
                      isLoadingProducts
                        ? 'Loading products...'
                        : 'Search Product'
                    }
                    title=""
                    emptyMessage={
                      isLoadingProducts
                        ? 'Loading...'
                        : (searchQuery?.trim()?.length ?? 0) >= MIN_SEARCH_CHARS
                          ? 'No products found'
                          : ''
                    }
                    contentWidth={550}
                    buttonInside={true}
                  />
                </div>
              </div>

              {/* Cart line items */}
              <div className="px-6 pb-6 space-y-4 bg-[#F9FAFB]">
                <div className="">
                  <p className="text-[13px] pt-3 text-[#52525B] font-semibold">
                    Add to Cart
                  </p>
                </div>
                {displayCartItems.map(item => {
                  const rawCartLine = cartItems.find(
                    (c: Record<string, unknown>) => c.lineId === item.id
                  ) as CartItemShape | undefined;
                  const rawLine = rawCartLine
                    ? {
                        lineId: rawCartLine.lineId,
                        itemId: rawCartLine.itemId,
                        orderLineKey: rawCartLine.orderLineKey,
                        quantity: rawCartLine.quantity,
                        shipNode: rawCartLine.shipNode,
                        unitOfMeasure: rawCartLine.unitOfMeasure,
                      }
                    : undefined;
                  return (
                    <CartInProduct
                      key={item.id}
                      item={item}
                      orderKey={orderKey}
                      rawLine={rawLine}
                      allocationDone={allocatedLineIds.includes(item.id)}
                      chargesDone={hasLineCharges(item.id)}
                      discountsDone={hasLineDiscounts(item.id)}
                      onDelete={i =>
                        removeCartItemFromOrder(
                          orderKey,
                          rawCartLine?.lineId ?? i.id
                        )
                      }
                      onEdit={i => setEditingLineId(i.id)}
                      isEditing={editingLineId === item.id}
                      onSaveQuantity={(lineId, newQty) => {
                        updateCartItemQuantityInOrder(orderKey, lineId, newQty);
                        setEditingLineId(null);
                      }}
                      onCancelEdit={() => setEditingLineId(null)}
                      onTitleClick={() => {
                        const tabId = activeTabId;
                        const content = getTabContent('product-cart-details');

                        if (content && tabId) {
                          updateTabContent(tabId, content);
                        }
                      }}
                      onChipClick={(label, _item) => {
                        if (label === 'Allocation' && rawCartLine) {
                          setAllocationLine({
                            orderLineKey:
                              rawCartLine.orderLineKey ?? rawCartLine.lineId,
                            lineId: rawCartLine.lineId,
                            itemId: rawCartLine.itemId,
                            quantity: rawCartLine.quantity,
                            shipNode: rawCartLine.shipNode || 'TE',
                            unitOfMeasure: rawCartLine.unitOfMeasure || 'YD',
                            orderedQty: rawCartLine.quantity,
                          });
                          const tabId = activeTabId;
                          const content = getTabContent('allocation');
                          if (tabId && content) {
                            updateTabContent(tabId, content);
                          }
                        }
                      }}
                    />
                  );
                })}
              </div>
            </div>

            {/* Bottom fixed footer for left section */}
            <div className="border-t border-[#E5E7EB] bg-white px-6 py-3 flex justify-end gap-3">
              <Button variant="outline" className="h-9 px-4 text-sm">
                Cancel
              </Button>
              <Button
                className={cn(
                  'h-9 px-5 text-sm text-white disabled:opacity-50 disabled:pointer-events-none',
                  allHeaderTasksDone
                    ? 'bg-tertiary hover:bg-tertiary/90'
                    : 'bg-[#4B5563] hover:bg-[#374151]'
                )}
                onClick={() => setShowSummary(true)}
                disabled={!allHeaderTasksDone}
              >
                Next
              </Button>
            </div>
          </div>

          {/* Right side: Order summary + tasks */}
          <CreateOrderRightBar
            summaryItems={orderSummaryItems}
            summaryTotal="$300.56"
            tasks={createOrderTasks}
            orderDetails={{
              payment: 'Net 30',
              paymentAccount: 'Corporate Gear',
            }}
          />
        </div>

        {/* Modals triggered from right-bar tasks */}
        {showSpecialServices && (
          <SpecialServicesModalBase
            open={showSpecialServices}
            onClose={() => setShowSpecialServices(false)}
            orderHeaderKey={orderKey || undefined}
            initialData={getHeaderSpecialServicesForOrder(orderKey)}
            onSave={data => setHeaderSpecialServicesForOrder(orderKey, data)}
            onSaveSuccess={() =>
              markHeaderTaskDoneForOrder(orderKey, 'special-services')
            }
          />
        )}
        {showHeaderCharges && (
          <AddHeaderLevelChargesModal
            open={showHeaderCharges}
            onClose={() => setShowHeaderCharges(false)}
            orderHeaderKey={orderKey || undefined}
            initialCharges={
              (
                getHeaderChargesForOrder(orderKey) as {
                  charges?: Record<string, unknown>[];
                }
              )?.charges ?? []
            }
            onSave={data => setHeaderChargesForOrder(orderKey, data)}
            onSaveSuccess={() =>
              markHeaderTaskDoneForOrder(orderKey, 'charges')
            }
          />
        )}
        {showHeaderDiscounts && (
          <AddHeaderLevelDiscountsModal
            open={showHeaderDiscounts}
            onClose={() => setShowHeaderDiscounts(false)}
            orderHeaderKey={orderKey || undefined}
            initialDiscounts={
              (
                getHeaderDiscountsForOrder(orderKey) as {
                  charges?: Record<string, unknown>[];
                }
              )?.charges ?? []
            }
            onSave={data => setHeaderDiscountsForOrder(orderKey, data)}
            onSaveSuccess={() =>
              markHeaderTaskDoneForOrder(orderKey, 'discounts')
            }
          />
        )}
        {showCarrierSelection && (
          <SelectCarrierModal
            open={showCarrierSelection}
            onClose={() => setShowCarrierSelection(false)}
            orderHeaderKey={orderKey || undefined}
            initialCarriers={
              (getCarrierSelectionForOrder(orderKey)?.carriers as any[]) ?? []
            }
            onApply={(carriers, deliveryInfo) =>
              setCarrierSelectionForOrder(orderKey, { carriers, deliveryInfo })
            }
            onSaveSuccess={() =>
              markHeaderTaskDoneForOrder(orderKey, 'carrier-selection')
            }
          />
        )}
        {showSummary && (
          <SummaryModal
            open={showSummary}
            onClose={() => setShowSummary(false)}
          />
        )}
      </div>
    </>
  );
};

export default CartInProducts;
