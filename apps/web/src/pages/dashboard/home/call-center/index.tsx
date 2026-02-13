import {
  AlertListCard,
  SavedSearches,
} from '@/components/dashboard/personas/call-center';
import {
  CartPlusIcon,
  OrderDocumentIcon,
  UserPlusIcon,
  UserSearchIcon,
  TruckIcon,
  LogoutIcon,
} from '@/assets/icons/index';
import { getTabContent } from '@/utils/tabContentMap';
import {
  useBreadcrumbStore,
  useTabsStore,
  useOrderStore,
} from '@glen-raven/shared';
import { buildFlow } from '@glen-raven/shared/utils';
import SearchCommand from '@/components/dashboard/search/search-command';

import QuickActions from '@/components/dashboard/quick-action/QuickActions';
import OrderCard from '@/components/dashboard/search-cards/order-card';
import CustomerCard from '@/components/dashboard/search-cards/custom-card';
// import PaymentModal from '@/components/dashboard/modals/payment';
import ChargesModal from '@/components/dashboard/modals/create-order/charges';
import SelectLevelOfServiceModal from '@/components/dashboard/modals/create-order/select-level-of-service';
import CallPickUpSuccessModal from '@/components/dashboard/modals/create-order/success/call-pickup';
// import DropshipSuccessModal from '@/components/dashboard/modals/create-order/success/dropship';
import ManageInstructionsModal from '@/components/dashboard/modals/create-order/manage-instructions';
import ChooseItemsToCancelModal from '@/components/dashboard/modals/create-order/choose-items-to-cancel';
import { useCreateDraftOrder } from '@glen-raven/shared/hooks/orders';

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
    address: '789 Innovation Dr',
  },
];

const CallCenterPersona = () => {
  const { addTab } = useTabsStore();
  const setBreadcrumb = useBreadcrumbStore(s => s.setBreadcrumb);
  const { setCurrentOrder } = useOrderStore();

  const { mutate: createDraftOrder, isSubmitting: isCreatingDraftOrder } =
    useCreateDraftOrder({
      onSuccess: response => {
        console.log('Draft order created:', response);

        const tabId = `draft-order-${response.Order.OrderNo}`;
        const tabContent = getTabContent(tabId);

        // Sync current order in global store so business tabs see same Order ID
        setCurrentOrder({
          orderHeaderKey: response.Order.OrderHeaderKey,
          orderNo: response.Order.OrderNo,
          orderDate: response.Order.OrderDate
            ? new Date(response.Order.OrderDate)
            : new Date(),
          orderStatus: 'draft',
          poNumber: response.Order.CustomerPONo || '',
          paymentTerms: 'Net 30',
          fulfillmentMethod: 'shipping',
          documentType: response.Order.DocumentType,
          enterpriseCode: response.Order.EnterpriseCode,
        });

        addTab({
          id: tabId,
          title: `Draft Order #${response.Order.OrderNo}`,
          content: tabContent || undefined,
          data: {
            DraftOrderFlag: response.Order.DraftOrderFlag,
            OrderDate: response.Order.OrderDate,
            OrderHeaderKey: response.Order.OrderHeaderKey,
            OrderNo: response.Order.OrderNo,
            DocumentType: response.Order.DocumentType,
            EnterpriseCode: response.Order.EnterpriseCode,
          },
        });
      },
      onError: error => {
        console.error('Error creating draft order:', error);
        // TODO: Show error notification to user
      },
    });

  const quickItems = [
    {
      name: 'Create Order',
      icon: CartPlusIcon,
      onClick: () => {
        // Call API - tab will be created in onSuccess callback
        createDraftOrder({});
      },
      loading: isCreatingDraftOrder,
      disabled: isCreatingDraftOrder,
    },
    {
      name: 'Search Order',
      icon: OrderDocumentIcon,
      onClick: () => {
        const tabId = 'orders';
        const tabContent = getTabContent(tabId);

        addTab({
          id: tabId,
          title: 'Orders',
          content: tabContent || undefined,
        });
      },
    },
    {
      name: 'Create Business',
      icon: UserPlusIcon,
      onClick: () => {
        const tabId = 'create-business';
        const tabContent = getTabContent(tabId);

        addTab({
          id: tabId,
          title: 'Create Business',
          content: tabContent || undefined,
        });
      },
    },
    {
      name: 'Search Business',
      icon: UserSearchIcon,
      onClick: () => {
        const tabId = 'customers';
        const tabContent = getTabContent(tabId);

        addTab({
          id: tabId,
          title: 'Customers',
          content: tabContent || undefined,
        });
      },
    },
    {
      name: 'Create Return',
      icon: LogoutIcon,
      onClick: () => {
        // TODO: Implement create return functionality when available
        const tabId = 'create-return';
        const tabContent = getTabContent(tabId);

        if (tabContent) {
          addTab({
            id: tabId,
            title: 'Create Return',
            content: tabContent,
          });
        } else {
          // Placeholder until return functionality is implemented
          addTab({
            id: tabId,
            title: 'Create Return',
            content: (
              <div className="p-6">
                Create Return functionality coming soon...
              </div>
            ),
          });
        }
      },
    },
    {
      name: 'Manage Return',
      icon: LogoutIcon,
      onClick: () => {
        // TODO: Implement manage return functionality when available
        const tabId = 'manage-return';
        const tabContent = getTabContent(tabId);

        if (tabContent) {
          addTab({
            id: tabId,
            title: 'Manage Return',
            content: tabContent,
          });
        } else {
          // Placeholder until return management functionality is implemented
          addTab({
            id: tabId,
            title: 'Manage Return',
            content: (
              <div className="p-6">
                Manage Return functionality coming soon...
              </div>
            ),
          });
        }
      },
    },
    {
      name: 'Track Shipment',
      icon: TruckIcon,
      onClick: () => {
        const tabId = 'ordertracking';
        const tabContent = getTabContent(tabId);

        addTab({
          id: tabId,
          title: 'Order Tracking',
          content: tabContent || undefined,
        });
      },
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
              placeholder="Search orders by Order ID..."
              title="Order Search"
              emptyMessage="Start typing to search..."
            />
          </div>

          <div className="relative">
            <SearchCommand
              items={dummyCustomers}
              CardComponent={CustomerCard}
              onSelect={customer => {
                const tabId = `business-details-${customer.customerId}`;
                const tabContent = getTabContent('business-details');
                const companyName = customer.companyName || 'Business Details';
                // Build breadcrumb from flow config
                const breadcrumb = buildFlow('business-details', {
                  companyName,
                  tabId,
                });
                setBreadcrumb(breadcrumb);

                addTab({
                  id: tabId,
                  title: companyName,
                  content: tabContent,
                  breadcrumb,
                });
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
              placeholder="Enter name, email, phone..."
              title="Customer Search"
              emptyMessage="Start typing to search..."
              groupHeading="Suggested"
            />
          </div>
        </div>

        <QuickActions items={quickItems} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <AlertListCard />
          <SavedSearches />
        </div>

        <div className="flex items-center flex-wrap gap-3">
          {/* <PaymentModal   open={true} onClose={() => {}} /> */}
          <CallPickUpSuccessModal />
          {/* <DropshipSuccessModal /> */}
          <ChargesModal />
          <SelectLevelOfServiceModal onClose={() => {}} />
          <ManageInstructionsModal />
          <ChooseItemsToCancelModal />
        </div>
      </div>
    </>
  );
};

export default CallCenterPersona;
