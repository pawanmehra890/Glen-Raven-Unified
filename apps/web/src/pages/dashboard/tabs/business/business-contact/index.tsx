import { useState } from 'react';
import {
  OrderUserInfo,
  OrderRightBar,
} from '@/components/dashboard/order-tracking';
import TableSearchHeader from '@/components/dashboard/search/table-search-header';
import { Button } from '@/components/ui/button';
import { PlusIcon } from '@/assets/icons';
import { useTabsStore, useBreadcrumbStore } from '@glen-raven/shared';
import { getTabContent } from '@/utils/tabContentMap';
import ContactDetailsTable from '@/components/dashboard/table/contact-details-table';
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

const rowData = [
  {
    'Order ID': '#295782',
    'Customer ID': '123457',
    'Customer Name': 'Initech',
    'Postal Code': '40041',
    Address: '456 Silicon Valley',
    'Order Total': '$350.75',
    Status: 'Pending',
    'Order Date': 'Nov 12, 2025 09:15 AM',
  },
  {
    'Order ID': '#295783',
    'Customer ID': '123458',
    'Customer Name': 'Acme Corporation',
    'Postal Code': '10001',
    Address: '123 Business St, NYC',
    'Order Total': '$850.00',
    Status: 'In Transit',
    'Order Date': 'Jan 18, 2024 02:30 PM',
  },
  {
    'Order ID': '#295784',
    'Customer ID': '123459',
    'Customer Name': 'ABC Textiles',
    'Postal Code': '02101',
    Address: '789 Innovation Dr, Boston',
    'Order Total': '$2,300.00',
    Status: 'Delivered',
    'Order Date': 'Jan 20, 2024 10:00 AM',
  },
];

const BusinessContact = () => {
  const [searchValue, setSearchValue] = useState('');
  const { tabs, activeTabId, updateTabContent } = useTabsStore();
  const setBreadcrumb = useBreadcrumbStore(s => s.setBreadcrumb);

  const discounts = [
    {
      title: '15% off Bulk Orders',
      description: 'Applied to orders over $5,000',
      icon: 'tag' as const,
    },
    {
      title: 'Free Freight Shipping',
      description: 'Active on all shipments',
      icon: 'truck' as const,
    },
  ];

  const paymentTerm = orderData.paymentTerms;

  return (
    <>
      {/* Order User Info Section */}
      <div className="flex items-center justify-between bg-[#FFFFFF] py-[18px] px-[24px] border-b border-[#A4A4A429]">
            <OrderUserInfo
              customerName={orderData.customerName}
              customerTags={orderData.customerTags}
              poNumber={orderData.poNumber}
              paymentTerms={orderData.paymentTerms}
              contactDetails={orderData.contactDetails}
              customerNotes={orderData.customerNotes}
            />
            <div className="">
              <Button
                variant="tertiary"
                size="default"
                onClick={() => {
                  const content = getTabContent('product-search-cart');
                  const draftOrderId = orderData.orderNumber;
                  const tabId = activeTabId;
                  const tabTitle = `Draft Order ID #${draftOrderId}`;
                  if (content && tabId) {
                    const activeTab = tabs.find(t => t.id === tabId);
                    const baseBreadcrumb = activeTab?.breadcrumb ?? [
                      { label: 'Home', tabId: null },
                      { label: 'Customers', tabId: null },
                      { label: activeTab?.title ?? 'Business', tabId, contentKey: 'business-details' },
                    ];
                    const breadcrumb = [
                      ...baseBreadcrumb,
                      { label: 'Create Order', tabId, contentKey: 'product-search-cart' },
                    ];
                    setBreadcrumb(breadcrumb);
                    updateTabContent(tabId, content, tabTitle, breadcrumb);
                  }
                }}
                className="gap-2"
              >
                Create Order
                <PlusIcon className="w-4 h-4" />
              </Button>
            </div>
          </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] h-[calc(100vh-100px)]">
        <div className="flex flex-col overflow-hidden">
       

          <div className="mt-[12px]">
            <TableSearchHeader
              title="All Orders"
              className="px-[24px]" // padding lives on the header itself
              searchBarProps={{
                placeholder: 'Search orders',
                value: searchValue,
                onChange: setSearchValue,
                showRefresh: true,
                showFilter: true,
                showSettings: false,
                showExport: false,
                // onFilter: () => setFilterOpen(true),
                // onSettings: () => setPreferencesOpen(true),
              }}
            />
          </div>
          <div className="mt-[12px] flex-1 overflow-hidden">
            <ContactDetailsTable rowData={rowData} />
          </div>
        </div>
        <div className="bg-[#FFFFFF] border-l border-[#E4E4E7] p-[20px] overflow-y-auto">
          <OrderRightBar discounts={discounts} paymentTerm={paymentTerm} />
        </div>
      </div>
    </>
  );
};

export default BusinessContact;
