import {
    CartPlusIcon,
    OrderDocumentIcon,
    UserPlusIcon,
    UserSearchIcon,
    TruckIcon,
    LogoutIcon,
  } from '@/assets/icons/index';
  
  import QuickActions from '@/components/dashboard/quick-action/QuickActions';
  import OrderCard from '@/components/dashboard/search-cards/order-card';
  import CustomerCard from '@/components/dashboard/search-cards/custom-card';
  
  import SearchCommand from '@/components/dashboard/search/search-command';
  import { useTabsStore } from '@glen-raven/shared';
  import { getTabContent } from '@/utils/tabContentMap';
  import EmptyStateCard from '@/components/dashboard/empty-order/no-order-found';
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
  const SearchQuickActions = () => {
    const { addTab } = useTabsStore();
  
    const quickItems = [
      {
        name: 'Create Order',
        icon: CartPlusIcon,
        iconProps: { color: '#036FED' },
        onClick: () => {
          // TODO: Implement create order functionality
          // For now, opening orders tab where user can create new orders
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
        name: 'Search Order',
        icon: OrderDocumentIcon,
        iconProps: { color: '#036FED' },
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
        iconProps: { color: '#036FED' },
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
        iconProps: { color: '#036FED' },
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
        iconProps: { color: '#036FED' },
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
              content: <div className="p-6">Create Return functionality coming soon...</div>,
            });
          }
        },
      },
      {
        name: 'Manage Return',
        icon: LogoutIcon,
        iconProps: { color: '#036FED' },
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
              content: <div className="p-6">Manage Return functionality coming soon...</div>,
            });
          }
        },
      },
      {
        name: 'Track Shipment',
        icon: TruckIcon,
        iconProps: { color: '#036FED' },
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
              placeholder="Enter name, email, phone..."
              title="Customer Search"
              emptyMessage="Start typing to search..."
              groupHeading="Suggested"
            />
          </div>
        </div>
  
        <QuickActions items={quickItems} />

        {/* Empty state cards grid
            - lg: 3 cards per row
            - if last row has 2 cards, each takes half width
        */}
        {(() => {
          const cards = [
            { title: 'Recent Customers' },
            { title: 'Recent Orders' },
            { title: 'Recent Shipments' },
            { title: 'Open Alerts' },
            {
              title: 'Saved Searches',
              primaryMessage: 'No Data',
              secondaryMessage: 'There is no data to show you right now',
            },
          ] as const;

          const total = cards.length;
          const lastRowHasTwo = total % 3 === 2;

          return (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6">
              {cards.map((card, index) => {
                const isLastTwo = lastRowHasTwo && index >= total - 2;
                return (
                  <EmptyStateCard
                    key={card.title}
                    title={card.title}
                    primaryMessage={
                      'primaryMessage' in card ? card.primaryMessage : undefined
                    }
                    secondaryMessage={
                      'secondaryMessage' in card
                        ? card.secondaryMessage
                        : undefined
                    }
                    className={isLastTwo ? 'lg:col-span-3' : 'lg:col-span-2'}
                  />
                );
              })}
            </div>
          );
        })()}
      </div>
    );
  };
  
  export default SearchQuickActions;
  