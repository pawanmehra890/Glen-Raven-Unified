import {
  OrderHeader,
  DeliverAddress,
} from '@/components/dashboard/order-tracking';
import { UserProfileIcon2 } from '@/assets/icons';
import  OrderProductDetail  from '@/components/dashboard/order-product-detail';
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

// Customer notes: note content as value, date as label; "+ Add More" action
const customerNotesData = [
  {
    label: 'Customer prefers email communication for all order updates. Avoid calling during working hours (9 AM–6 PM).',
    value:
      '12-10-2024',
  },
  {
    label: 'Customer prefers email communication for all order updates. Avoid calling during working hours (9 AM–6 PM).',
    value:
      '12-10-2024',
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





const deliveryAddress = {
  line1: '123, Street Wall',
  area: 'Bay Wood',
  city: 'New York',
  state: 'DC',
  country: 'USA',
  postalCode: '10001',
  icon: UserProfileIcon2,
  iconColor: '#4F6BED',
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
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px]   ">
          {/* Left Side - Stepper and Main Content */}
          <div className="space-y-6 border-r border-[#A4A4A429]">

            <DeliverAddress address={deliveryAddress} />
            <OrderProductDetail {...productDetail} />

          </div>
        
          {/* Right Side - Sidebar */}
          <div className="space-y-6 p-[20px] bg-[#FFFFFF]">

          </div>
        </div>
      </div>


    </>
  );
};

export default SearchProduct;
