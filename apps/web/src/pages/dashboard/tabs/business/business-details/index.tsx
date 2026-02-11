import { useState } from 'react';
import { useBreadcrumbStore, useTabsStore } from '@glen-raven/shared';
import { getTabContent } from '@/utils/tabContentMap';
import { OrderUserInfo } from '@/components/dashboard/order-tracking';
import TableSearchHeader from '@/components/dashboard/search/table-search-header';
import { Button } from '@/components/ui/button';
import ContactsTable, {
  type ContactRow,
} from '@/components/dashboard/table/contacts-table';
import { PlusIcon, BuildingIcon } from '@/assets/icons';
import QuickTasks from '@/components/dashboard/order-tracking/quick-task';
import PaymentDetails from '@/components/dashboard/order-tracking/payment-details';
import CustomerDetailsCard, {
  type CustomerDetailItem,
} from '@/components/dashboard/order-tracking/customer-details';

const orderMenuData: {
  title: string;
  items: { label: string; onClick: () => void }[];
}[] = [
  {
    title: 'Order Related',
    items: [
      { label: 'Order Search', onClick: () => console.log('Order Search') },
      { label: 'Create Order', onClick: () => console.log('Create Order') },
    ],
  },
  {
    title: 'Returns',
    items: [
      { label: 'Return Orders', onClick: () => console.log('Return Orders') },
      { label: 'Create Return', onClick: () => console.log('Create Return') },
    ],
  },
  {
    title: 'Products',
    items: [
      {
        label: 'Recently Ordered',
        onClick: () => console.log('Recently Ordered'),
      },
    ],
  },
  {
    title: 'Others',
    items: [
      { label: 'Notes', onClick: () => console.log('Notes') },
      {
        label: 'Payment Methods',
        onClick: () => console.log('Payment Methods'),
      },
      {
        label: 'Ordering Permission',
        onClick: () => console.log('Ordering Permission'),
      },
    ],
  },
];

const customerDetailsItems: CustomerDetailItem[] = [
  {
    label: 'Billing Address',
    value: '123 billing New York , NY',
  },
  {
    label: 'Shipping Address',
    value: '465 Avenue New York , NY',
  },
  {
    label: 'Email ID',
    value: 'acme2343@gmail.com',
  },
  {
    label: 'Servicing DC',
    value: 'Dallas DC',
  },
  {
    label: 'Account Representative',
    value: 'John Doe',
  },
  {
    label: 'Insides Sales Representative',
    value: 'Mark Spencer',
  },
  {
    label: 'Market Segment',
    value: 'Lorem ipsum',
  },
];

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
  customerName: 'Acme Corporation',
  customerTags: [
    { label: 'Trivantage +', variant: 'trivant' as const },
    { label: 'Active', variant: 'active' as const },
  ],
  orderNumber: '4445636',
  poNumber: '#315156465',
  paymentTerms: 'Net 30',
  orderStatus: 'confirmed',
  orderDate: new Date('2024-05-28T10:30:00'),
  contactDetails: contactDetailsData.details,
  customerNotes: customerNotesData,
  orderNotes: contactDetailsData.details,
  icon: <BuildingIcon color="#D97706" width={40} height={32} />,
  iconBg: '#FDF2E9',
};

const contactsData: ContactRow[] = [
  {
    'Contact Type': 'AP',
    'Contact Name': 'Anya Sharma',
    'Email ID': 'anyasharma@example.com',
    'User ID': 'anyasharma@example.com',
    'Phone Number': '+1 -575-345-2345',
    Status: 'Active',
  },
  {
    'Contact Type': 'Sales',
    'Contact Name': 'John Doe',
    'Email ID': 'johndoe@example.com',
    'User ID': 'johndoe@example.com',
    'Phone Number': '+1 -555-123-4567',
    Status: 'Active',
  },
  {
    'Contact Type': 'Support',
    'Contact Name': 'Jane Smith',
    'Email ID': 'janesmith@example.com',
    'User ID': 'janesmith@example.com',
    'Phone Number': '+1 -555-987-6543',
    Status: 'Inactive',
  },
];

const BusinessDetails = () => {
  const [searchValue, setSearchValue] = useState('');
  const { activeTabId, updateTabContent } = useTabsStore();
  const setBreadcrumb = useBreadcrumbStore(s => s.setBreadcrumb);
  const tabs = useTabsStore(s => s.tabs);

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
          icon={orderData.icon}
          iconBg={orderData.iconBg}
        />
        <div className="">
          <Button
            variant="tertiary"
            size="default"
            onClick={() => console.log('Create Order')}
            className="gap-2"
          >
            Create Order
            <PlusIcon className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] h-[calc(100vh-120px)]">
        <div className="flex flex-col overflow-hidden">
          <div className="mt-[12px]">
            <TableSearchHeader
              title="All Contact"
              className="px-[24px]"
              searchBarProps={{
                placeholder: 'Search orders',
                value: searchValue,
                onChange: setSearchValue,
                showRefresh: true,
                showFilter: true,
                showSettings: false,
                showExport: false,
              }}
            />
          </div>

          <div className="mt-[12px] flex-1 overflow-hidden">
            <ContactsTable
              rowData={contactsData}
              onCellClick={row => {
                const tabId = activeTabId;
                const tabTitle = row['Contact Name'];
                const content = getTabContent('business-contact');
                if (content && tabId) {
                  const activeTab = tabs.find(t => t.id === tabId);
                  const baseBreadcrumb = activeTab?.breadcrumb ?? [
                    { label: 'Home', tabId: null },
                    { label: 'Customers', tabId: null },
                    {
                      label: activeTab?.title ?? 'Business',
                      tabId,
                      contentKey: 'business-details',
                    },
                  ];
                  const breadcrumb = [
                    ...baseBreadcrumb,
                    { label: tabTitle, tabId, contentKey: 'business-contact' },
                  ];
                  setBreadcrumb(breadcrumb);
                  updateTabContent(tabId, content, tabTitle, breadcrumb);
                }
              }}
            />
          </div>
        </div>
        <div className="bg-[#FFFFFF] border-l border-[#E4E4E7] p-[20px] space-y-4 overflow-y-auto">
          <QuickTasks sections={orderMenuData} />
          <CustomerDetailsCard items={customerDetailsItems} />
          <PaymentDetails value={paymentTerm} />
        </div>
      </div>
    </>
  );
};

export default BusinessDetails;
