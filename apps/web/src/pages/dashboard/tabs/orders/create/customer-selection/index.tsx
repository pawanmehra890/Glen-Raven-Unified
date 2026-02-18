import { useState } from 'react';
import {
  OrderUserInfo,
  OrderRightBar,
} from '@/components/dashboard/order-tracking';
import TableSearchHeader from '@/components/dashboard/search/table-search-header';
import { Button } from '@/components/ui/button';
import { PlusIcon } from '@/assets/icons';
import { useTabsStore, useBreadcrumbStore } from '@glen-raven/shared';
import { useOrderDataStore } from '@glen-raven/shared/stores/order';
import { buildFlow } from '@glen-raven/shared/utils';
import { getTabContent } from '@/utils/tabContentMap';

/** Generate a unique draft order so each "Create Order" has its own cart and data */
function createNewDraftOrder() {
  const ts = Date.now();
  const orderHeaderKey = `DRAFT-${ts}`;
  const orderNo = `Y${ts.toString().slice(-9)}`;
  const orderDate = new Date();
  return {
    orderHeaderKey,
    orderNo,
    orderDate,
    orderStatus: 'draft' as const,
    poNumber: '',
    paymentTerms: 'Net 30',
    fulfillmentMethod: 'shipping' as const,
    documentType: '0001',
    enterpriseCode: 'TV',
  };
}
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

// Customer notes: note content as label, date as value; "+ Add More" adds an input; arrow icon adds that text to the list
const initialCustomerNotes: { label: string; value: string }[] = [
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
];

const BusinessContact = () => {
  const [searchValue, setSearchValue] = useState('');
  const [customerNotes, setCustomerNotes] = useState(initialCustomerNotes);
  const { tabs, activeTabId, updateTabContent, updateTabData } = useTabsStore();
  const setBreadcrumb = useBreadcrumbStore(s => s.setBreadcrumb);
  const addOrder = useOrderDataStore(s => s.addOrder);

  const addMoreNote = {
    label: '+ Add More',
    value: '',
    onClick: () => {
      // New input is added by OrderUserInfo; user types and clicks arrow to add to list
    },
  };

  const customerNotesWithAddMore = [...customerNotes, addMoreNote];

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
    customerNotes: customerNotesWithAddMore,
    orderNotes: contactDetailsData.details,
  };

  const handleAddCustomerNote = (label: string) => {
    const dateStr = new Date().toLocaleDateString('en-US', {
      month: '2-digit',
      day: '2-digit',
      year: 'numeric',
    });
    setCustomerNotes(prev => [...prev, { label, value: dateStr }]);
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
          onAddCustomerNote={handleAddCustomerNote}
        />
        <div className="">
          <Button
            variant="tertiary"
            size="default"
            onClick={() => {
              const content = getTabContent('product-search-cart');
              const tabId = activeTabId;
              if (content && tabId) {
                const newOrder = createNewDraftOrder();
                addOrder(newOrder.orderHeaderKey);
                updateTabData(tabId, {
                  OrderHeaderKey: newOrder.orderHeaderKey,
                  OrderNo: newOrder.orderNo,
                  OrderDate: newOrder.orderDate.toISOString(),
                  DocumentType: newOrder.documentType,
                  EnterpriseCode: newOrder.enterpriseCode,
                });
                const displayOrderId = newOrder.orderHeaderKey.startsWith('DRAFT-') ? newOrder.orderHeaderKey.slice(6) : newOrder.orderHeaderKey;
                const tabTitle = `Draft Order #${displayOrderId}`;
                const activeTab = tabs.find(t => t.id === tabId);
                const baseBreadcrumb = activeTab?.breadcrumb || [];
                const breadcrumb = buildFlow(
                  'product-search-cart',
                  { tabId },
                  baseBreadcrumb
                );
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
