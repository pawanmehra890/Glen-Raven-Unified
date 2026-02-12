import { useState } from 'react';
import { OrderHeader } from '@/components/dashboard/order-tracking';
import DeliverToDetails, {
  type DeliverToDetailsData,
} from '@/components/dashboard/customer-select/deliver-to-details';
import FulfillMethod, {
  type FulfillmentMethodData,
} from '@/components/dashboard/customer-select/fullfill-method';
import OrderProductDetail from '@/components/dashboard/product-cards/product-cart-details';
import DiscountedRemnants, {
  type DiscountedRemnantItem,
} from '@/components/dashboard/product-cards/discount-remnant-right-bar';
import ProductAccordion, {
  type AccordionItemType,
} from '@/components/dashboard/product-cards/product-cart-details/product-accordion';
import RelatedProducts, {
  type RelatedProductItem,
} from '@/components/dashboard/product-cards/product-cart-details/related-products';
import InventoryTable, {
  type InventoryColumn,
  type InventoryRow,
} from '@/components/dashboard/table/inventory-table';
import SearchCommand from '@/components/dashboard/search/search-command';
import {
  ProductSearchCommandCard,
  type ProductSearchItem,
} from '@/components/dashboard/product-cards/product-search-card';
import { DocumentAddIcon } from '@/assets/icons';
import { 
  useTabsStore, 
  useOrderStore,
  useGetFulfillmentOptionsWrapperService,
  useReserveAvailableInventoryEx,
  useModifyFulfillmentOptions,
  type GetFulfillmentOptionsWrapperServiceResponse,
  type ReserveAvailableInventoryExResponse,
  type ModifyFulfillmentOptionsResponse,
} from '@glen-raven/shared';
import { getTabContent } from '@/utils/tabContentMap';

type ContactDetailsSection = {
  title: string;
  details: { label: string; value: string }[];
};

const productDetail = {
  title: 'Sunbrella® Transcend Upholstery 54" Overdraw Neon',
  sku: '87002-0006',
  description:
    'The Sunbrella collection of Awning & Marine Fabric, including Hogan Flame in burnt orange, offers customers …',
  sidemarks: [
    {
      label: 'Sidemark',
      icon: <DocumentAddIcon width={16} height={16} />,
    },
  ],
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

// Inventory table columns
const inventoryColumns: InventoryColumn[] = [
  { key: 'shipNode', label: 'Ship Node' },
  { key: 'onHandQty', label: 'On-hand Qty' },
  { key: 'rgn', label: 'RGN' },
  { key: 'naftaCertified', label: 'NAFTA Certified' },
  { key: 'measured', label: 'Measured' },
  { key: 'grade', label: 'Grade' },
  { key: 'lot', label: 'Lot#' },
  { key: 'lotKeyReference', label: 'Lot Key Reference' },
];

// Inventory table data
const inventoryData: InventoryRow[] = [
  {
    shipNode: 'Dallas DC',
    onHandQty: 3,
    rgn: '0000000000114694578724',
    naftaCertified: 'N',
    measured: 'N',
    grade: 'N',
    lot: '-',
    lotKeyReference: '0353235',
  },
  {
    shipNode: 'Dallas DC',
    onHandQty: 3,
    rgn: '0000000000114694578724',
    naftaCertified: 'N',
    measured: 'N',
    grade: 'N',
    lot: '-',
    lotKeyReference: '0353235',
  },
  {
    shipNode: 'Dallas DC',
    onHandQty: 3,
    rgn: '0000000000114694578724',
    naftaCertified: 'N',
    measured: 'N',
    grade: 'N',
    lot: '-',
    lotKeyReference: '0353235',
  },
  {
    shipNode: 'Dallas DC',
    onHandQty: 3,
    rgn: '0000000000114694578724',
    naftaCertified: 'N',
    measured: 'N',
    grade: 'N',
    lot: '-',
    lotKeyReference: '0353235',
  },
  {
    shipNode: 'Dallas DC',
    onHandQty: 3,
    rgn: '0000000000114694578724',
    naftaCertified: 'N',
    measured: 'N',
    grade: 'N',
    lot: '-',
    lotKeyReference: '0353235',
  },
];

// Related products data (badges, image, title, item info, pricing, unit)
const relatedProductsData: RelatedProductItem[] = [
  {
    id: '1',
    badges: [
      { label: 'Shipping Allowed', variant: 'success' },
      { label: 'Pickup Allowed', variant: 'success' },
      { label: 'Discounted Price', variant: 'discount' },
    ],
    imageUrl:
      'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=200&h=200&fit=crop',
    title: 'Sunbrella® Awning / Marine',
    color: 'Jockey Red',
    itemNumber: '546677',
    standardPackSize: 'Standard Pack of 43.475 yard',
    discountLabel: '56% OFF',
    originalPrice: '$329.99',
    currentPriceRange: '$110.56 - $129.99',
    unitLabel: 'Yard',
  },
  {
    id: '2',
    badges: [
      { label: 'Shipping Allowed', variant: 'success' },
      { label: 'Pickup Allowed', variant: 'success' },
      { label: 'Discounted Price', variant: 'discount' },
    ],
    imageUrl:
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&h=200&fit=crop',
    title: 'Sunbrella® Awning / Marine',
    color: 'Marine Blue',
    itemNumber: '456234',
    standardPackSize: 'Standard Pack of 43.475 yard',
    discountLabel: '56% OFF',
    originalPrice: '$329.99',
    currentPriceRange: '$110.56 - $129.99',
    unitLabel: 'Yard',
  },
  {
    id: '3',
    badges: [
      { label: 'Shipping Allowed', variant: 'success' },
      { label: 'Pickup Allowed', variant: 'success' },
      { label: 'Discounted Price', variant: 'discount' },
    ],
    imageUrl:
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&h=200&fit=crop',
    title: 'Sunbrella® Awning / Marine',
    color: 'Marine Blue',
    itemNumber: '127456',
    standardPackSize: 'Standard Pack of 43.475 yard',
    discountLabel: '56% OFF',
    originalPrice: '$329.99',
    currentPriceRange: '$110.56 - $129.99',
    unitLabel: 'Yard',
  },
];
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

// Accordion data for product details
const productAccordionData: AccordionItemType[] = [
  {
    title: 'Overview',
    data: [
      { key: 'Unit of Measure', value: 'YD' },
      { key: 'Standard Pack', value: '60' },
      { key: 'Manufacture/Brand', value: 'Glen Raven Mills Inc' },
      { key: 'Manufacture Product ID', value: 'FF 6003-00000' },
      { key: 'Pick Up Allowed', value: 'Yes' },
      { key: 'Shipping Allowed', value: 'Yes' },
      { key: 'Is Bundle Product', value: 'No' },
      { key: 'Is Configurable', value: 'No' },
      { key: 'Is Preconfigured Product', value: 'No' },
      { key: 'Warranty', value: '10 Year' },
      { key: 'Tarriff', value: 'Y' },
      { key: 'Discounted', value: 'N' },
      { key: 'Planned', value: '01,02,03,04' },
    ],
  },
  {
    title: 'Inventory Supply',
    customContent: (
      <InventoryTable columns={inventoryColumns} data={inventoryData} />
    ),
  },
  {
    title: 'Specification',
    data: [
      { key: 'Unit of Measure', value: 'YD' },
      { key: 'Standard Pack', value: '60' },
      { key: 'Manufacture/Brand', value: 'Glen Raven Mills Inc' },
      { key: 'Manufacture Product ID', value: 'FF 6003-00000' },
      { key: 'Pick Up Allowed', value: 'Yes' },
      { key: 'Shipping Allowed', value: 'Yes' },
      { key: 'Is Bundle Product', value: 'No' },
      { key: 'Is Configurable', value: 'No' },
      { key: 'Is Preconfigured Product', value: 'No' },
      { key: 'Warranty', value: '10 Year' },
      { key: 'Tarriff', value: 'Y' },
      { key: 'Discounted', value: 'N' },
      { key: 'Planned', value: '01,02,03,04' },
    ],
  },
];

const SearchProduct = () => {
  const { activeTabId, updateTabContent } = useTabsStore();
  const { currentOrder, customerData, addressData, addCartItem } = useOrderStore();

  // State to store intermediate API data for the current product being added
  const [currentProductData, setCurrentProductData] = useState<{
    itemId: string;
    quantity: string;
    tagNumber?: string;
    shipNode?: string;
    batchNo?: string;
  } | null>(null);

  // API Hooks
  const { mutate: getFulfillmentOptions, isSubmitting: isGettingFulfillment } = 
    useGetFulfillmentOptionsWrapperService({
      onSuccess: (fulfillmentResponse: GetFulfillmentOptionsWrapperServiceResponse) => {
        console.log('✅ STEP 4.2 SUCCESS: Got fulfillment options');
        console.log('📥 Fulfillment Response:', fulfillmentResponse);
        
        // Extract TagNumber and ShipNode from response
        const promiseLine = fulfillmentResponse.PromiseLines?.PromiseLine?.[0];
        const option = promiseLine?.Options?.Option?.[0]; // First option (PICK)
        const assignment = option?.Assignments?.Assignment?.[0];
        const supply = assignment?.Supplies?.Supply;
        
        const tagNumber = supply?.TagNumber;
        const shipNode = supply?.ShipNode;
        const batchNo = supply?.Tag?.BatchNo;
        
        console.log('🏷️ TagNumber:', tagNumber);
        console.log('🏢 ShipNode:', shipNode);
        console.log('📦 BatchNo:', batchNo);
        
        // Store this data for later use
        setCurrentProductData({
          itemId: '721755',
          quantity: '2',
          tagNumber,
          shipNode,
          batchNo,
        });
        
        // Now call Reserve API with TagNumber
        if (tagNumber && shipNode) {
          reserveInventory({
            AggregateSupplyOfNonRequestedTag: 'N',
            CheckInventory: 'Y',
            DisplayLocalizedFieldInLocale: 'en_US_EST',
            IgnoreOrdering: 'Y',
            IsIntendToUpdate: 'N',
            OrganizationCode: 'TV',
            ReservationParameters: {
              AllowPartialReservation: 'N',
              ReservationID: `${currentOrder?.orderHeaderKey}_1`,
            },
            ShipToAddress: {
              State: addressData?.shipToAddress?.state || 'MO',
            },
            PromiseLines: {
              PromiseLine: [{
                ItemID: '721755', // From selected product
                LineId: '1',
                ProductClass: 'A',
                ReqEndDate: '',
                ReqStartDate: '',
                RequiredQty: '2', // From quantity input
                ShipNode: shipNode,
                UnitOfMeasure: 'YD',
                Tag: {
                  BatchNo: tagNumber,
                  LotAttribute1: 'N',
                  LotNumber: '',
                  RevisionNo: 'Y',
                  TagNumber: tagNumber,
                },
              }],
            },
          });
        }
      },
      onError: (error: Error) => {
        console.error('❌ STEP 4.2 FAILED:', error);
      },
    });

  const { mutate: reserveInventory, isSubmitting: isReserving } = 
    useReserveAvailableInventoryEx({
      onSuccess: (reserveResponse: ReserveAvailableInventoryExResponse) => {
        console.log('✅ STEP 4.3 SUCCESS: Inventory reserved');
        console.log('📥 Reserve Response:', reserveResponse);
        
        // Now add line item to order using modifyFulfillmentOptions
        addLineItem({
          BillToID: customerData?.customerId || '',
          DeliveryMethod: 'SHP',
          DisplayLocalizedFieldInLocale: 'en_US_EST',
          DocumentType: '0001',
          EnterpriseCode: 'TV',
          EntryType: 'Call Center',
          IgnoreOrdering: 'Y',
          IsShipComplete: 'N',
          OrderHeaderKey: currentOrder?.orderHeaderKey || '',
          ReqShipDate: '',
          ShipNode: '',
          ValidateItems: 'Y',
          OrderLines: {
            OrderLine: [{
              DeliveryMethod: 'SHP',
              OrderedQty: '',
              ReqShipDate: '',
              ShipNode: 'TE',
              TransactionalLineId: '1',
              ValidateItem: 'N',
              OrderLineReservations: {
                Reset: 'Y',
                OrderLineReservation: [{
                  BatchNo: reserveResponse.PromiseLines?.PromiseLine?.[0]?.TagNumber || '',
                  ItemID: '721755',
                  LotAttribute1: 'N',
                  LotNumber: '',
                  Node: 'TE',
                  ProductClass: 'A',
                  Quantity: '2',
                  RequestedReservationDate: '',
                  ReservationID: `${currentOrder?.orderHeaderKey}_1`,
                  RevisionNo: 'Y',
                  TagNumber: reserveResponse.PromiseLines?.PromiseLine?.[0]?.TagNumber || '',
                  UnitOfMeasure: 'YD',
                }],
              },
              OrderLineTranQuantity: {
                OrderedQty: '2',
              },
              Extn: {
                ExtnReqDropShip: 'N',
              },
              Item: {
                ItemID: '721755',
                ProductClass: 'A',
                UnitOfMeasure: 'YD',
              },
              LinePriceInfo: {
                ListPrice: '22.46',
              },
            }],
          },
        } as any);
      },
      onError: (error: Error) => {
        console.error('❌ STEP 4.3 FAILED:', error);
      },
    });

  const { mutate: addLineItem, isSubmitting: isAddingLineItem } = 
    useModifyFulfillmentOptions({
      onSuccess: (response: ModifyFulfillmentOptionsResponse) => {
        console.log('✅ STEP 4.4 SUCCESS: Line item added to order');
        console.log('📥 Add Line Item Response:', response);
        
        // Add item to cart store
        if (currentProductData) {
          addCartItem({
            lineId: '1', // Will be dynamic later
            itemId: currentProductData.itemId,
            itemName: 'Sunbrella® Transcend Upholstery 54" Overdraw Neon', // From productDetail
            sku: '87002-0006',
            description: 'The Sunbrella collection of Awning & Marine Fabric...',
            quantity: currentProductData.quantity,
            unitOfMeasure: 'YD',
            listPrice: '22.46',
            currentPrice: '22.46',
            lineTotal: (parseFloat(currentProductData.quantity) * 22.46).toFixed(2),
            deliveryMethod: 'SHP',
            shipNode: currentProductData.shipNode || 'TE',
            tagNumber: currentProductData.tagNumber,
            batchNo: currentProductData.batchNo,
            reservationId: `${currentOrder?.orderHeaderKey}_1`,
            imageUrl: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=800&h=600&fit=crop',
            color: 'Neon',
            size: 'Standard pack of 43.745 yd',
          });
          
          console.log('🛒 Item added to cart store');
        }
        
        // Now navigate to cart page
        const tabId = activeTabId;
        const content = getTabContent('cart-in-products');

        if (tabId && content) {
          updateTabContent(tabId, content);
        }
      },
      onError: (error: Error) => {
        console.error('❌ STEP 4.4 FAILED:', error);
      },
    });

  // Combined loading state for all three API calls
  const isAddingToCart = isGettingFulfillment || isReserving || isAddingLineItem;

  const handleAddToCart = () => {
    console.log('🛒 ADD TO CART CLICKED - Starting API chain...');
    console.log('📋 Current Order:', currentOrder);
    console.log('👤 Customer Data:', customerData);
    console.log('📍 Address Data:', addressData);

    // STEP 1: Call GetFulfillmentOptionsWrapperService
    getFulfillmentOptions({
      AggregateSupplyOfNonRequestedTag: 'N',
      DemandType: 'OPEN_ORDER',
      IgnoreOrdering: '',
      IgnoreUnpromised: 'N',
      IsSubstitutionAllowed: 'Y',
      OrganizationCode: 'TV',
      SourcingClassification: 'TE',
      EvaluateOptions: {
        EvaluateOption: [
          {
            DeliveryMethod: 'DEL',
            OptionNo: '1',
            ShipToAddress: {
              AddressLine1: addressData?.shipToAddress?.addressLine1 || '',
              AddressLine2: addressData?.shipToAddress?.addressLine2 || '',
              City: addressData?.shipToAddress?.city || '',
              Company: '',
              Country: addressData?.shipToAddress?.country || 'US',
              CountryDesc: addressData?.shipToAddress?.country || 'US',
              DayPhone: '',
              FirstName: '',
              IsAddressVerified: 'N',
              IsCommercialAddress: 'Y',
              LastName: '',
              PersonInfoKey: addressData?.shipToAddress?.personInfoKey || '',
              State: addressData?.shipToAddress?.state || '',
              ZipCode: addressData?.shipToAddress?.zipCode || '',
              isHistory: 'N',
            },
          },
          {
            DeliveryMethod: 'SHP',
            OptionNo: '2',
            ShipToAddress: {
              AddressLine1: addressData?.shipToAddress?.addressLine1 || '',
              AddressLine2: addressData?.shipToAddress?.addressLine2 || '',
              City: addressData?.shipToAddress?.city || '',
              Company: '',
              Country: addressData?.shipToAddress?.country || 'US',
              CountryDesc: addressData?.shipToAddress?.country || 'US',
              DayPhone: '',
              FirstName: '',
              IsAddressVerified: 'N',
              IsCommercialAddress: 'Y',
              LastName: '',
              PersonInfoKey: addressData?.shipToAddress?.personInfoKey || '',
              State: addressData?.shipToAddress?.state || '',
              ZipCode: addressData?.shipToAddress?.zipCode || '',
              isHistory: 'N',
            },
          },
          {
            DeliveryMethod: 'PICK',
            Node: '',
            OptionNo: '3',
          },
        ],
      },
      PromiseLines: {
        PromiseLine: [{
          ItemID: '721755', // Hardcoded for now - should come from selected product
          LineId: '1',
          ProductClass: 'A',
          ReqEndDate: '',
          ReqStartDate: '',
          RequiredQty: '2', // Hardcoded for now - should come from quantity input
          ShipNode: '',
          UnitOfMeasure: 'YD',
        }],
      },
      EvaluateOrder: {
        OrderHeaderKey: currentOrder?.orderHeaderKey || '202601271233086557266055',
      },
    });
  };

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
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px]   bg-white">
          {/* Left Side - Stepper and Main Content */}
          <div className=" p-[24px] ">
            <div className=" py-4 flex ">
              <div className="w-full max-w-[550px]">
                <SearchCommand<ProductSearchItem>
                  items={products}
                  CardComponent={ProductSearchCommandCard}
                  onSelect={item => {
                    console.log('Selected product', item);
                    // When a product is selected, open product-cart-details
                    // in the SAME tab (draft order), keeping the tab title.
                    const tabId = activeTabId;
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
            <OrderProductDetail
              {...productDetail}
              onAddToCart={handleAddToCart}
              isAddingToCart={isAddingToCart}
            />
            {/* Product Accordion */}
            <div className="">
              <ProductAccordion
                items={productAccordionData}
                defaultOpen="Overview"
              />
            </div>
            <div className="mt-6">
              <RelatedProducts items={relatedProductsData} />
            </div>
          </div>

          {/* Right Side - Sidebar */}
          <div className="space-y-6  bg-[#FFFFFF] h-full">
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
