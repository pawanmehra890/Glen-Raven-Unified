import { useState } from 'react';
import { OrderHeader } from '@/components/dashboard/order-tracking';
import DeliverToDetails, {
  type DeliverToDetailsData,
} from '@/components/dashboard/customer-select/deliver-to-details';
import FulfillMethod, {
  type FulfillmentMethodData,
} from '@/components/dashboard/customer-select/fullfill-method';
import SearchCommand from '@/components/dashboard/search/search-command';
import {
  ProductSearchCommandCard,
  type ProductSearchItem,
} from '@/components/dashboard/product-cards/product-search-card';
import type { OrderProductDetailProps } from '@/components/dashboard/product-cards/product-cart-details';
import CartInProduct, {
  type CartInProductItem,
} from '@/components/dashboard/product-cards/cart-in-product';
import CreateOrderRightBar, {
  type CreateOrderTaskItem,
} from '@/components/dashboard/product-cards/create-order-right-bar';
import type { OrderSummaryItem } from '@/components/dashboard/order-tracking/order-summary';
import { useTabsStore } from '@glen-raven/shared';
import { getTabContent } from '@/utils/tabContentMap';
import {
  DocumentAddIcon,
  GridIcon,
  DollarIcon,
  DiscountIcon,
  Truck2Icon,
  PencilIcon,
} from '@/assets/icons';
import { Button } from '@/components/ui/button';
import SpecialServicesModalBase from '@/components/dashboard/modals/create-order/special-services';
import AddHeaderLevelChargesModal from '@/components/dashboard/modals/create-order/add-header-level-charges';
import AddHeaderLevelDiscountsModal from '@/components/dashboard/modals/create-order/add-header-level-discounts';
import AddLineLevelChargesModal from '@/components/dashboard/modals/create-order/add-line-level-charges';
import AddLineLevelDiscountsModal from '@/components/dashboard/modals/create-order/add-line-level-discounts';
import SelectCarrierModal from '@/components/dashboard/modals/create-order/select-carrier';
import SummaryModal from '@/components/dashboard/modals/create-order/summary';
type ContactDetailsSection = {
  title: string;
  details: { label: string; value: string }[];
};

// Same details data for Contact Details and Order Notes – change per order later
const contactDetailsData: ContactDetailsSection = {
  title: 'Details',
  details: [
    { label: 'Email ID', value: 'Ashisharma@gmail.com' },
    { label: 'Contact No', value: '+266-236-214' },
    { label: 'Billing Address', value: '123 high street road, New York' },
    { label: 'Customer Since', value: '10-10-2022' },
  ],
};

// Customer notes: note content as value, date as label; "+ Add More" action
const customerNotesData = [
  {
    label:
      'Customer prefers email communication for all order updates. Avoid calling during working hours (9 AM–6 PM).',
    value: '12-10-2024',
  },
  {
    label:
      'Customer prefers email communication for all order updates. Avoid calling during working hours (9 AM–6 PM).',
    value: '12-10-2024',
  },
  {
    label: '+ Add More',
    value: '',
    onClick: () => console.log('Add note'),
  },
];

const orderData = {
  customerName: 'Anya Sharma',
  customerTags: [
    { label: 'Trivantage +', variant: 'trivant' as const },
    { label: 'Active', variant: 'active' as const },
  ],
  paymentTerms: 'Net 30',
  orderNumber: '4445636',
  poNumber: '#315156465',
  orderStatus: 'confirmed',
  orderDate: new Date('2024-05-28T10:30:00'),
  contactDetails: contactDetailsData.details,
  customerNotes: customerNotesData,
  orderNotes: contactDetailsData.details,
};

const deliverToData: DeliverToDetailsData = {
  address: '123, Street Wall, Bay Wood, New York, DC, USA, 10001',
};

const defaultFulfillmentMethodData: FulfillmentMethodData = {
  label: 'Update Fulfillment Method',
  options: [
    {
      value: 'shipping',
      title: 'Shipping',
      description: 'Ship directly to the customer’s saved address',
    },
    {
      value: 'pickup',
      title: 'Pickup',
      description: 'Customer will pickup from a local store',
    },
    {
      value: 'dropship',
      title: 'Request Dropship from Vendor',
      description: 'Ship directly from vendor to customer',
    },
  ],
};
const fulfillMethodData: FulfillmentMethodData = defaultFulfillmentMethodData;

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
    currentPriceRange: '$110.56 – $129.99',
    originalPriceRange: '$229.99 – $320.01',
    saveText: 'Save upto $90 (56%)',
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
    currentPriceRange: '$110.56 – $129.99',
    originalPriceRange: '$229.99 – $320.01',
    saveText: 'Save upto $90 (56%)',
    unitLabel: 'Yard',
    detail: productDetail,
  },
  {
    id: '877355-3',
    productId: '877355',
    productName: 'Sunbrella® Fusion Upholstery',
    size: 'Standard pack of 43.745 yd',
    colour: 'Black',
    currentPriceRange: '$110.56 – $129.99',
    originalPriceRange: '$229.99 – $320.01',
    saveText: 'Save upto $90 (56%)',
    unitLabel: 'Yard',
    detail: productDetail,
  },
];

// Dummy cart line items for \"Cart In Products\" view
const cartItems: CartInProductItem[] = [
  {
    id: 'line-1',
    title: 'Sunbrella® Transcend Upholstery 54\" Overdraw Neon 87002-0006',
    sku: '743969',
    color: 'Sea green',
    yardage: '1.2',
    unitLabel: 'Yard',
    imageUrl:
      'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=400&h=300&fit=crop',
    discountLabel: '-20% OFF',
    originalPrice: '$32.00 – $45.00',
    currentPrice: '$130.00',
    status: 'In Stock',
    sidemarks: [
      { label: '743969' },
      { label: 'Sea green' },
      { label: 'Sidemarks', icon: <DocumentAddIcon className="w-4 h-4" /> },
      { label: 'Line Notes', icon: <DocumentAddIcon className="w-4 h-4" /> },
    ],
    actionChips: ['Allocation', 'Charge', 'Discounts'],
  },
  {
    id: 'line-2',
    title: 'Sunbrella® Fusion Upholstery',
    sku: '877355',
    color: 'Black',
    yardage: '2.0',
    unitLabel: 'Yard',
    imageUrl:
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
    discountLabel: '-20% OFF',
    originalPrice: '$229.99 – $320.01',
    currentPrice: '$110.56 – $129.99',
    status: 'In Stock',
    sidemarks: [
      { label: 'Sidemarks', icon: <PencilIcon className="w-4 h-4" /> },
    ],
    actionChips: ['Allocation', 'Charge', 'Discounts'],
  },
];

// Simple static order summary data for now
const orderSummaryItems: OrderSummaryItem[] = [
  { label: 'Subtotal', value: '$240.56' },
  { label: 'Freight', value: '$40.00' },
  { label: 'Tax', value: '$20.00' },
];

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
  const { activeTabId, updateTabContent } = useTabsStore();
  const [showSpecialServices, setShowSpecialServices] = useState(false);
  const [showHeaderCharges, setShowHeaderCharges] = useState(false);
  const [showHeaderDiscounts, setShowHeaderDiscounts] = useState(false);
  const [showLineCharges, setShowLineCharges] = useState(false);
  const [showLineDiscounts, setShowLineDiscounts] = useState(false);
 const [showCarrierSelection, setShowCarrierSelection] = useState(false);
 const [showSummary, setShowSummary] = useState(false);
 
  // Map base tasks to tasks with behavior (open modals)
  const createOrderTasks: CreateOrderTaskItem[] = baseCreateOrderTasks.map(
    task => {
      if (task.id === 'special-services') {
        return { ...task, onAction: () => setShowSpecialServices(true) };
      }
      if (task.id === 'charges') {
        return { ...task, onAction: () => setShowHeaderCharges(true) };
      }
      if (task.id === 'discounts') {
        return { ...task, onAction: () => setShowHeaderDiscounts(true) };
      }
      return task;
    }
    if (task.id === 'carrier-selection') {
      return { ...task, onAction: () => setShowCarrierSelection(true) };
    }
    return task;
  });
  return (
    <>
      <div className="w-full min-h-screen bg-splashbg flex flex-col">
        {/* Header Section */}

        <OrderHeader
          customerName={orderData.customerName}
          customerTags={orderData.customerTags}
          poNumber={orderData.poNumber}
          paymentTerms={orderData.paymentTerms}
          contactDetails={orderData.contactDetails}
          customerNotes={orderData.customerNotes}
          orderNumber={orderData.orderNumber}
          orderStatus={orderData.orderStatus as any}
          orderDate={orderData.orderDate}
          orderNotes={orderData.orderNotes}
        />
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] h-[calc(100vh-120px)]">
          {/* Left column: Deliver to + content + sticky footer */}
          <div className="flex flex-col overflow-hidden">
            <div className="flex-1 overflow-y-auto">
              <div className="py-[9px] px-[24px] flex items-center justify-between border-b border-border bg-white">
                <DeliverToDetails data={deliverToData} />
                <FulfillMethod data={fulfillMethodData} />
              </div>

              {/* Search command + popover results */}
              <div className="px-[24px] py-4 flex bg-white">
                <div className="w-full max-w-[550px]">
                  <SearchCommand<ProductSearchItem>
                    items={products}
                    CardComponent={ProductSearchCommandCard}
                    onSelect={item => {
                      console.log('Selected product', item);
                      // When a product is selected, open product-cart-details
                      // in the SAME tab (draft order), keeping the tab title.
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
                    title=""
                    groupHeading="Suggested"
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
                {cartItems.map(item => (
                  <CartInProduct
                    key={item.id}
                    item={item}
                    onChipClick={label => {
                      if (label === 'Allocation') {
                        const tabId = activeTabId;
                        const content = getTabContent('allocation');
                        if (tabId && content) {
                          updateTabContent(tabId, content);
                        }
                      }
                      if (label === 'Charge') {
                        setShowLineCharges(true);
                      }
                      if (label === 'Discounts') {
                        setShowLineDiscounts(true);
                      }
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
              <Button className="h-9 px-5 text-sm bg-[#4B5563] hover:bg-[#374151] text-white" onClick={() => setShowSummary(true)}>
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
              payment: orderData.paymentTerms,
              paymentAccount: 'Corporate Gear',
            }}
          />
        </div>

        {/* Modals triggered from right-bar tasks */}
        {showSpecialServices && (
          <SpecialServicesModalBase
            open={showSpecialServices}
            onClose={() => setShowSpecialServices(false)}
          />
        )}
        {showHeaderCharges && (
          <AddHeaderLevelChargesModal
            open={showHeaderCharges}
            onClose={() => setShowHeaderCharges(false)}
          />
        )}
        {showHeaderDiscounts && (
          <AddHeaderLevelDiscountsModal
            open={showHeaderDiscounts}
            onClose={() => setShowHeaderDiscounts(false)}
          />
        )}
        {showLineCharges && (
          <AddLineLevelChargesModal
            open={showLineCharges}
            onClose={() => setShowLineCharges(false)}
          />
        )}
        {showLineDiscounts && (
          <AddLineLevelDiscountsModal
            open={showLineDiscounts}
            onClose={() => setShowLineDiscounts(false)}
          />
        )}
        {
          showCarrierSelection && (
            <SelectCarrierModal
              open={showCarrierSelection}
              onClose={() => setShowCarrierSelection(false)}
            />
          )
        }
        {
          showSummary && (
            <SummaryModal
              open={showSummary}
              onClose={() => setShowSummary(false)}
            />
          )
        }
      </div>
    </>
  );
};

export default CartInProducts;
