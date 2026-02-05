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
import { ArchiveIcon } from '@/assets/icons';
import { useTabsStore } from '@glen-raven/shared';
import { getTabContent } from '@/utils/tabContentMap';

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

const ProductSearchCart = () => {
  const { activeTabId, updateTabContent } = useTabsStore();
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

        {/* Deliver to + fulfillment */}
        <div className="py-[9px] px-[24px] flex items-center justify-between border-b border-border">
          <DeliverToDetails data={deliverToData} />
          <FulfillMethod data={fulfillMethodData} />
        </div>

        {/* Search command + popover results */}
        <div className="px-[24px] py-4 flex ">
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
             {/* Centered empty state */}

             <div className="flex-1 flex flex-col items-center justify-center px-4 text-center min-h-0">
          <ArchiveIcon color="#D1D5DB" width={50} height={50} />
          <p className="mt-3 text-sm text-[#617589]">
            Start by searching and adding products to cart
          </p>
        </div>
         
      </div>
    </>
  );
};

export default ProductSearchCart;
