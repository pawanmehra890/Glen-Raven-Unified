import { OrderHeader } from '@/components/dashboard/order-tracking';
import DeliverToDetails, {
  type DeliverToDetailsData,
} from '@/components/dashboard/customer-select/deliver-to-details';
import FulfillMethod, {
  type FulfillmentMethodData,
} from '@/components/dashboard/customer-select/fullfill-method';
import { UserProfileIcon2 } from '@/assets/icons';
import OrderProductDetail from '@/components/dashboard/product-cards/product-cart-details';
import DiscountedRemnants, {
  type DiscountedRemnantItem,
} from '@/components/dashboard/product-cards/discount-remnant-right-bar';

type ContactDetailsSection = {
  title: string;
  details: { label: string; value: string }[];
};

const productDetail = {
  title: 'Sunbrella® Transcend Upholstery 54" Overdraw Neon',
  sku: '87002-0006',
  description:
    'The Sunbrella collection of Awning & Marine Fabric, including Hogan Flame in burnt orange, offers customers …',
  sidemarks: ['E.g. Project Name'],
  mainImage:
    'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=800&h=600&fit=crop',
  thumbnails: [
    'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=200&h=200&fit=crop',
    'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&h=200&fit=crop',
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&h=200&fit=crop',
    'https://images.unsplash.com/photo-1545239351-1141bd82e8a6?w=200&h=200&fit=crop',
  ],
  priceTiers: [
    { range: '1 - 4', price: '$47.57 /Yard' },
    { range: '5 - 9', price: '$45.19 /Yard' },
    { range: '10+', price: '$42.81 /Yard' },
  ],
  discountLabel: '-20%',
  originalPriceRange: '$32.00 – $45.00',
  currentPriceRange: '$110.56 – $129.99',
  unitLabel: 'Yard',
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

const discountedRemnantsData: DiscountedRemnantItem[] = [
  {
    productName: 'Prestige Velour - Beige',
    sku: '78655459',
    yardage: '5.45',
    discountLabel: '56% OFF',
    originalPrice: '$329.99',
    currentPriceRange: '$110.56 - $129.99',
    unitLabel: 'Yard',
  },
  {
    productName: 'Prestige Velour - Beige',
    sku: '78655459',
    yardage: '5.45',
    discountLabel: '56% OFF',
    originalPrice: '$329.99',
    currentPriceRange: '$110.56 - $129.99',
    unitLabel: 'Yard',
  },
  {
    productName: 'Prestige Velour - Beige',
    sku: '78655459',
    yardage: '5.45',
    discountLabel: '56% OFF',
    originalPrice: '$329.99',
    currentPriceRange: '$110.56 - $129.99',
    unitLabel: 'Yard',
  },
  {
    productName: 'Prestige Velour - Beige',
    sku: '78655459',
    yardage: '5.45',
    discountLabel: '56% OFF',
    originalPrice: '$329.99',
    currentPriceRange: '$110.56 - $129.99',
    unitLabel: 'Yard',
  },
];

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

const SearchProduct = () => {
  return (
    <>
      <div className="w-full  min-h-screen">
        {/* Header Section */}
        <div className="">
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
        </div>
        {/* Main Content Grid - Left content and Right sidebar */}
        <div className="py-[9px] px-[24px] flex items-center justify-between border-b border-border bg-[#FFFFFF]">
          <DeliverToDetails data={deliverToData} />
          <FulfillMethod data={fulfillMethodData} />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px]   ">
          {/* Left Side - Stepper and Main Content */}
          <div className="space-y-6 border-r border-[#A4A4A429]">
            <OrderProductDetail {...productDetail} />
          </div>

          {/* Right Side - Sidebar */}
          <div className="space-y-6 p-[20px] bg-[#FFFFFF]">
            <DiscountedRemnants
              items={discountedRemnantsData}
              onAddToCart={item => console.log('Add to cart', item)}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default SearchProduct;
