import { useState } from 'react';
import { OrderPageHeader } from '@/components/dashboard/order-tracking';
import RightSideBarWithBottomBarLayout from '@/layouts/right-sidebar-with-bottom-bar';
import SearchCommand from '@/components/dashboard/search/search-command';
import {
  ProductSearchCommandCard,
  type ProductSearchItem,
} from '@/components/dashboard/product-cards/product-search-card';
import type { OrderProductDetailProps } from '@/components/dashboard/product-cards/product-cart-details';
import CartInProduct, {
  type CartInProductItem,
  type CartLineRaw,
} from '@/components/dashboard/product-cards/cart-in-product';
import CreateOrderRightBar, {
  type CreateOrderTaskItem,
} from '@/components/dashboard/product-cards/create-order-right-bar';
import type { OrderSummaryItem } from '@/components/dashboard/order-tracking/order-summary';
import { useTabsStore, formatQuantityUS } from '@glen-raven/shared';
import { useOrderDataStore } from '@glen-raven/shared/stores/order';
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

const productDetail: OrderProductDetailProps = {
  title: 'Sunbrella® Fusion Upholstery',
  sku: '877355',
  description:
    'Sunbrella® Fusion Upholstery fabric offers lasting comfort and style for indoor and outdoor spaces.',
  sidemarks: [],
  mainImage:
    'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=800&h=600&fit=crop',
  thumbnails: [
    'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=200&h=200&fit=crop',
  ],
  priceTiers: [
    { range: '1 - 4', price: '$47.57 /Yard' },
    { range: '5 - 9', price: '$45.19 /Yard' },
    { range: '10+', price: '$42.81 /Yard' },
  ],
  discountLabel: '-20%',
  originalPriceRange: '$229.99 – $320.01',
  currentPriceRange: '$110.56 – $129.99',
  unitLabel: 'Yard',
};

const products: ProductSearchItem[] = [
  {
    id: '877355',
    productId: '877355',
    productName: 'Sunbrella® Fusion Upholstery',
    size: 'Standard pack of 43.745 yd',
    colour: 'Black',
    currentPriceRange: {
      from: '110.56',
      to: '129.99',
    },
    originalPriceRange: {
      from: '229.99',
      to: '320.01',
    },
    saveAmount: '90',
    savePercentage: '56',
    unitLabel: 'Yard',
    detail: productDetail,
  },
  // For now, same data repeated 2 more times to match design
  {
    id: '877355-2',
    productId: '877355',
    productName: 'Sunbrella® Fusion Upholstery',
    size: 'Standard pack of 43.745 yd',
    colour: 'Black',
    currentPriceRange: {
      from: '110.56',
      to: '129.99',
    },
    originalPriceRange: {
      from: '229.99',
      to: '320.01',
    },
    saveAmount: '90',
    savePercentage: '56',
    unitLabel: 'Yard',
    detail: productDetail,
  },
  {
    id: '877355-3',
    productId: '877355',
    productName: 'Sunbrella® Fusion Upholstery',
    size: 'Standard pack of 43.745 yd',
    colour: 'Black',
    currentPriceRange: {
      from: '110.56',
      to: '129.99',
    },
    originalPriceRange: {
      from: '229.99',
      to: '320.01',
    },
    saveAmount: '90',
    savePercentage: '56',
    unitLabel: 'Yard',
    detail: productDetail,
  },
];

// REMOVED: Static cart items - now using dynamic data from order store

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
    getCartForOrder,
    removeCartItemFromOrder,
    updateCartItemQuantityInOrder,
    getAllocatedLineIds,
    getChargesDoneLineIds,
    getDiscountsDoneLineIds,
    getHeaderTasksDone,
    markHeaderTaskDoneForOrder,
  } = useOrderDataStore();

  // Strict: use only this tab's order so each project has its own cart and allocation state
  const tabOrderKey = getTabData(activeTabId ?? '')?.OrderHeaderKey;
  const orderKey = tabOrderKey ?? currentOrderId ?? '';
  const cartItems = getCartForOrder(orderKey) ?? [];
  const allocatedLineIds = orderKey ? getAllocatedLineIds(orderKey) : [];
  const chargesDoneLineIds = getChargesDoneLineIds(orderKey);
  const discountsDoneLineIds = getDiscountsDoneLineIds(orderKey);
  const headerTasksDone = getHeaderTasksDone(orderKey);

  const HEADER_TASK_IDS = [
    'special-services',
    'charges',
    'discounts',
    'carrier-selection',
  ] as const;
  const allHeaderTasksDone = HEADER_TASK_IDS.every(id =>
    headerTasksDone.includes(id)
  );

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

  const rawLinesByLineId = new Map<string, CartLineRaw>();
  cartItems.forEach((item: Record<string, unknown>) => {
    const c = item as unknown as CartItemShape;
    rawLinesByLineId.set(c.lineId, {
      lineId: c.lineId,
      itemId: c.itemId,
      orderLineKey: c.orderLineKey,
      quantity: c.quantity,
      shipNode: c.shipNode,
      unitOfMeasure: c.unitOfMeasure,
    });
  });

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
      <div className="flex flex-col h-full">
        <OrderPageHeader />

                      if (content && tabId) {
                        updateTabContent(tabId, content);
                      }
                    }}
                    filterFn={(item, query) => {
                      const q = query.toLowerCase();
                      return (
                        item.productName.toLowerCase().includes(q) ||
                        item.productId.toLowerCase().includes(q) ||
                        item.size.toLowerCase().includes(q) ||
                        item.colour.toLowerCase().includes(q)
                      );
                    }}
                    placeholder="Search Product"
                    title=""
                    emptyMessage="Start typing to search products..."
                    contentWidth={550}
                    buttonInside={true}
                  />
                </div>
              </div>

              {/* Cart line items */}
              <div className="px-[24px] pb-6 space-y-4 bg-[#F9FAFB]">
                <div className="">
                  <p className="text-[13px] pt-[12px] font-medium text-[#52525B] font-semibold">
                    Add to Cart
                  </p>
                </div>
                {displayCartItems.map(item => (
                  <CartInProduct
                    key={item.id}
                    item={item}
                    orderKey={orderKey}
                    rawLine={rawLinesByLineId.get(item.id)}
                    allocationDone={allocatedLineIds.includes(item.id)}
                    chargesDone={chargesDoneLineIds.includes(item.id)}
                    discountsDone={discountsDoneLineIds.includes(item.id)}
                    onDelete={i => removeCartItemFromOrder(orderKey, i.id)}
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
                      if (content && tabId) updateTabContent(tabId, content);
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Bottom fixed footer for left section */}
            <div className="border-t border-[#E5E7EB] bg-white px-[24px] py-3 flex justify-end gap-3">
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
            </>
          }
          mainContentContainerClassName="p-0"
          wrapperContainerClassName=""
        >
          <div className="space-y-4 pb-4">
            {/* Search command + popover results */}
            <div className="flex bg-white px-6 py-4">
              <div className="w-full max-w-md">
                <SearchCommand<ProductSearchItem>
                  items={products}
                  CardComponent={ProductSearchCommandCard}
                  onSelect={() => {
                    // When a product is selected, open product-cart-details in the SAME tab (draft order).
                    const tabId = activeTabId || 'product-search-cart';
                    const content = getTabContent('product-cart-details');

                    if (content && tabId) {
                      updateTabContent(tabId, content);
                    }
                  }}
                  filterFn={(item, query) => {
                    const q = query.toLowerCase();
                    return (
                      item.productName.toLowerCase().includes(q) ||
                      item.productId.toLowerCase().includes(q) ||
                      item.size.toLowerCase().includes(q) ||
                      item.colour.toLowerCase().includes(q)
                    );
                  }}
                  placeholder="Search Product"
                  emptyMessage="Start typing to search products..."
                  contentWidth={550}
                  buttonInside={true}
                />
              </div>
            </div>

            {/* Cart line items */}
            <div className="space-y-4 px-6">
              <div className="">
                <p className="text-[13px] text-[#52525B] font-semibold">
                  Add to Cart
                </p>
              </div>
              {displayCartItems.map(item => (
                <CartInProduct
                  key={item.id}
                  item={item}
                  allocationDone={allocatedLineIds.includes(item.id)}
                  chargesDone={chargesDoneLineIds.includes(item.id)}
                  discountsDone={discountsDoneLineIds.includes(item.id)}
                  onDelete={i => removeCartItemFromOrder(orderKey, i.id)}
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
                  onChipClick={label => {
                    if (label === 'Allocation') {
                      const raw = cartItems.find(
                        (c: Record<string, unknown>) => c.lineId === item.id
                      );
                      const cartLine = raw as unknown as
                        | CartItemShape
                        | undefined;
                      if (cartLine) {
                        setAllocationLine({
                          orderLineKey:
                            cartLine.orderLineKey ?? cartLine.lineId,
                          lineId: cartLine.lineId,
                          itemId: cartLine.itemId,
                          quantity: cartLine.quantity,
                          shipNode: cartLine.shipNode || 'TE',
                          unitOfMeasure: cartLine.unitOfMeasure || 'YD',
                          orderedQty: cartLine.quantity,
                        });
                        const tabId = activeTabId;
                        const content = getTabContent('allocation');
                        if (tabId && content) {
                          updateTabContent(tabId, content);
                        }
                      }
                    }
                    if (label === 'Charge') {
                      setLineIdForChargesModal(item.id);
                      setShowLineCharges(true);
                    }
                    if (label === 'Discounts') {
                      setLineIdForDiscountsModal(item.id);
                      setShowLineDiscounts(true);
                    }
                  }}
                />
              ))}
            </div>
          </div>
        </RightSideBarWithBottomBarLayout>

        {/* Modals triggered from right-bar tasks */}
        {showSpecialServices && (
          <SpecialServicesModalBase
            open={showSpecialServices}
            onClose={() => setShowSpecialServices(false)}
            orderHeaderKey={orderKey || undefined}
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
