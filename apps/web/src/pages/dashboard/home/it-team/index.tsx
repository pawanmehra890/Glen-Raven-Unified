import {
  UserAccessSummaryCard,
  IntegrationHealthMonitorCard,
  JobExecutionSummaryCard,
  RecentAuditActivityCard,
  ErrorCenterAndExceptionQueueCard,
} from '@/components/dashboard/personas/it-team';
import {
  CartPlusIcon,
  CircleThreeDivisionIcon,
  DollarInHomeIcon,
  PersonWalkingIcon,
  PlusInBoxIcon,
  TriangleWithExclamationMarkIcon,
  TwoUserIcon,
} from '@/assets/icons/index';
import { getTabContent } from '@/utils/tabContentMap';
import { useTabsStore } from '@glen-raven/shared';
import SearchCommand from '@/components/dashboard/search/search-command';

import QuickActions from '@/components/dashboard/quick-action/QuickActions';
import OrderCard from '@/components/dashboard/search-cards/order-card';
import CustomerCard from '@/components/dashboard/search-cards/custom-card';

// Dummy order data
const dummyOrders = [
  {
    id: '12232345',
    orderNumber: '12232345',
    date: '12/12/2002',
    customerId: '1232345',
    companyName: 'Acme Corporation',
    phone: '+657-656-8676',
    contactName: 'Anya Sharma',
    email: 'test@gmail.com',
  },
  {
    id: '12232346',
    orderNumber: '12232346',
    date: '12/12/2002',
    customerId: '1232345',
    companyName: 'Acme Corporation',
    phone: '+657-656-8676',
    contactName: 'Anya Sharma',
    email: 'test@gmail.com',
  },
  {
    id: '12232347',
    orderNumber: '12232347',
    date: '12/12/2002',
    customerId: '1232345',
    companyName: 'Acme Corporation',
    phone: '+657-656-8676',
    contactName: 'Anya Sharma',
    email: 'test@gmail.com',
  },
  {
    id: '12232345',
    orderNumber: '12232345',
    date: '12/12/2002',
    customerId: '1232345',
    companyName: 'Acme Corporation',
    phone: '+657-656-8676',
    contactName: 'Anya Sharma',
    email: 'test@gmail.com',
  },
  {
    id: '12232346',
    orderNumber: '12232346',
    date: '12/12/2002',
    customerId: '1232345',
    companyName: 'Acme Corporation',
    phone: '+657-656-8676',
    contactName: 'Anya Sharma',
    email: 'test@gmail.com',
  },
  {
    id: '12232347',
    orderNumber: '12232347',
    date: '12/12/2002',
    customerId: '1232345',
    companyName: 'Acme Corporation',
    phone: '+657-656-8676',
    contactName: 'Anya Sharma',
    email: 'test@gmail.com',
  },
];

// Dummy customer data
const dummyCustomers = [
  {
    id: 'cust-001',
    customerId: '1232345',
    companyName: 'Acme Corporation',
    contactName: 'Anya Sharma',
    email: 'anya@acme.com',
    phone: '+657-656-8676',
    address: '123 Business St, NYC',
  },
  {
    id: 'cust-002',
    customerId: '1232346',
    companyName: 'Global Tech Inc',
    contactName: 'John Smith',
    email: 'john@globaltech.com',
    phone: '+657-656-8677',
    address: '456 Tech Ave, SF',
  },
  {
    id: 'cust-003',
    customerId: '1232347',
    companyName: 'Innovation Labs',
    contactName: 'Sarah Johnson',
    email: 'sarah@innovationlabs.com',
    phone: '+657-656-8678',
    address: '789 Innovation Dr, Boston',
  },
];

const ItTeamPersona = () => {
  const { addTab } = useTabsStore();

  const quickItems = [
    {
      name: 'Manage User',
      icon: PlusInBoxIcon,
      onClick: () => {},
    },
    {
      name: 'Role & Permission',
      icon: PersonWalkingIcon,
      onClick: () => {},
    },
    {
      name: 'Audit Log Viewer',
      icon: DollarInHomeIcon,
      onClick: () => {},
    },
    {
      name: 'Integration Health',
      icon: CircleThreeDivisionIcon,
      onClick: () => {},
    },
    {
      name: 'Error & Exception Center',
      icon: TwoUserIcon,
      onClick: () => {},
    },
    {
      name: 'Schedule Jobs Dashboard',
      icon: TriangleWithExclamationMarkIcon,
      onClick: () => {},
    },
  ];

  return (
    <>
      <div className="p-6 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 relative">
          <div className="relative">
            <SearchCommand
              items={dummyOrders}
              CardComponent={OrderCard}
              onSelect={order => {
                console.log('Selected order:', order);
              }}
              filterFn={(order, search) =>
                order.orderNumber?.toString().includes(search) ?? false
              }
              placeholder="Search Purchase Order"
              title="Search Purchase Order"
              emptyMessage="Start typing to search..."
              groupHeading="Suggested"
            />
          </div>

          <div className="relative">
            <SearchCommand
              items={dummyCustomers}
              CardComponent={CustomerCard}
              onSelect={customer => {
                console.log('Selected customer:', customer);
              }}
              filterFn={(customer, search) => {
                const lowerSearch = search.toLowerCase();
                return (
                  (customer.companyName?.toLowerCase().includes(lowerSearch) ??
                    false) ||
                  (customer.contactName?.toLowerCase().includes(lowerSearch) ??
                    false) ||
                  (customer.email?.toLowerCase().includes(lowerSearch) ??
                    false) ||
                  (customer.phone?.toLowerCase().includes(lowerSearch) ??
                    false) ||
                  (customer.customerId?.toString().includes(search) ?? false)
                );
              }}
              placeholder="Search Transfer Order"
              title="Search Transfer Order"
              emptyMessage="Start typing to search..."
              groupHeading="Suggested"
            />
          </div>
        </div>

        <QuickActions
          items={quickItems}
          listContainerClassNames="lg:grid-cols-6"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          <UserAccessSummaryCard />
          <IntegrationHealthMonitorCard />
          <JobExecutionSummaryCard />

          <div className="col-span-full grid grid-cols-1 lg:grid-cols-2 gap-6">
            <RecentAuditActivityCard />
            <ErrorCenterAndExceptionQueueCard />
          </div>
        </div>
      </div>
    </>
  );
};

export default ItTeamPersona;
