import { useState, useMemo } from 'react';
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
  useOrderSearch,
  useCustomerSearch,
  CUSTOMER_CARD_FIELDS,
  ORDER_CARD_FIELDS,
  getBffAuthPayload,
  useAuthStore,
} from '@glen-raven/shared';
import { useOrderDataStore } from '@glen-raven/shared/stores/order';
import { buildFlow, shouldBypassApiOnFailure } from '@glen-raven/shared/utils';
import SearchCommand from '@/components/dashboard/search/search-command';

import QuickActions from '@/components/dashboard/quick-action/QuickActions';
import OrderCard from '@/components/dashboard/search-cards/order-card';
import CustomerCard from '@/components/dashboard/search-cards/custom-card';
import { useCreateDraftOrder } from '@glen-raven/shared/hooks/orders';

/** Map OpenSearch order hit to OrderCard shape */
function mapOrderItem(raw: any) {
  return {
    id: raw.orderNo ?? raw.orderHeaderKey ?? raw.id,
    orderNumber: raw.orderNo ?? raw.orderNumber,
    date: raw.orderDate ?? raw.date,
    customerId: raw.customerId ?? raw.billToCustomerId,
    companyName: raw.billToName ?? raw.companyName,
    phone: raw.billToPhone ?? raw.phone,
    contactName: raw.billToName ?? raw.contactName,
    email: raw.billToEmail ?? raw.email,
    ...raw,
  };
}

/** Map Customer OpenSearch _source (personInfo or flat) to CustomerCard shape. */
function mapCustomerItem(
  raw: import('@glen-raven/shared').CustomerSearchHitSource
) {
  if (!raw) {
    return {
      id: '',
      customerId: '',
      companyName: '',
      contactName: '',
      email: '',
      phone: '',
      address: '',
    };
  }
  if ('personInfo' in raw && raw.personInfo) {
    const p = raw.personInfo;
    const address =
      [p.addressLine1, p.addressLine2, p.addressLine3]
        .filter((line): line is string => line != null && line !== '')
        .join(', ') || '';
    return {
      id: p.personInfoKey,
      customerId: p.personInfoKey,
      companyName: p.company ?? '',
      contactName: p.fullName ?? '',
      email: p.email ?? '',
      phone: p.dayPhone ?? p.mobilePhone ?? '',
      address,
      ...raw,
    };
  }
  const flat = raw as import('@glen-raven/shared').CustomerSearchHitSourceFlat;
  return {
    id: flat.customerId ?? flat.customerKey ?? '',
    customerId: flat.customerId ?? flat.customerKey ?? '',
    companyName: flat.organizationCode ?? '',
    contactName: '',
    email: '',
    phone: '',
    address: '',
    ...raw,
  };
}

const CallCenterPersona = () => {
  const { addTab } = useTabsStore();
  const setBreadcrumb = useBreadcrumbStore(s => s.setBreadcrumb);
  const addOrder = useOrderDataStore(s => s.addOrder);
  const setCurrentOrderId = useOrderDataStore(s => s.setCurrentOrderId);
  const setCustomerSelectForOrder = useOrderDataStore(
    s => s.setCustomerSelectForOrder
  );
  const setDraftOrderResponseForOrder = useOrderDataStore(
    s => s.setDraftOrderResponseForOrder
  );

  const [orderSearchText, setOrderSearchText] = useState('');
  const [customerSearchText, setCustomerSearchText] = useState('');
  const [activeSearch, setActiveSearch] = useState<'order' | 'customer' | null>(
    null
  );

  const {
    items: orderSearchItems,
    isLoading: orderSearchLoading,
    meetsMinChars: orderMeetsMinChars,
  } = useOrderSearch({
    text: orderSearchText,
    limit: 25,
    minChars: 3,
    debounceMs: 500,
    allowEmpty: false,
    returnFields: ORDER_CARD_FIELDS,
  });

  const {
    items: customerSearchItems,
    isLoading: customerSearchLoading,
    meetsMinChars: customerMeetsMinChars,
  } = useCustomerSearch({
    text: customerSearchText,
    offset: 0,
    limit: 25,
    minChars: 3,
    debounceMs: 400,
    allowEmpty: false,
    fields: CUSTOMER_CARD_FIELDS,
  });

  const orderItems = useMemo(
    () => (orderSearchItems ?? []).map(mapOrderItem),
    [orderSearchItems]
  );
  const customerItems = useMemo(
    () => (customerSearchItems ?? []).map(mapCustomerItem),
    [customerSearchItems]
  );

  const { mutate: createDraftOrder, isSubmitting: isCreatingDraftOrder } =
    useCreateDraftOrder({
      onSuccess: response => {
        const order = response.Order;
        const orderHeaderKey = order.OrderHeaderKey ?? '';
        const orderNo = order.OrderNo ?? orderHeaderKey;
        const tabId = `draft-order-${orderNo}`;
        const tabContent = getTabContent(tabId);

        addOrder(orderNo);
        setCustomerSelectForOrder(orderNo, {}); // customer data only; order metadata in draftOrderApiResponse
        setDraftOrderResponseForOrder(
          orderNo,
          order as Record<string, unknown>
        );

        addTab({
          id: tabId,
          title: `Draft Order #${orderNo}`,
          content: tabContent || undefined,
          data: {
            OrderHeaderKey: orderHeaderKey,
            OrderNo: orderNo,
            OrderDate: order.OrderDate,
            DocumentType: order.DocumentType ?? '0001',
            EnterpriseCode: order.EnterpriseCode ?? 'TV',
            DraftOrderFlag: order.DraftOrderFlag ?? 'Y',
          },
        });
        setCurrentOrderId(orderNo);
      },
      onError: error => {
        console.error('Error creating draft order:', error);
        // TODO: Show error notification to user
      },
    });
  const handleCreateOrder = () => {
    const { loginId, userToken } = useAuthStore.getState();
    // const { loginid, token } = getBffAuthPayload();
    createDraftOrder({
      DisplayLocalizedFieldInLocale: 'en_US_EST',
      DocumentType: '0001',
      DraftOrderFlag: 'Y',
      EnterpriseCode: 'TV',
      EntryType: 'Call Center',
      IgnoreOrdering: 'Y',
      ValidateItem: 'N',
      PriceInfo: { Currency: 'USD' },
      loginid: loginId ?? '',
      token: userToken ?? '',
    });
  };

  const quickItems = [
    {
      name: 'Create Order',
      icon: CartPlusIcon,
      onClick: handleCreateOrder,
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
              items={orderItems}
              CardComponent={OrderCard}
              value={orderSearchText}
              onChange={v => {
                setOrderSearchText(v);
                setActiveSearch('order');
              }}
              isActive={activeSearch === 'order'}
              onSelect={order => {
                const orderHeaderKey =
                  order.orderHeaderKey ?? order.id?.toString?.() ?? '';
                const orderNo =
                  order.orderNumber ?? order.orderNo ?? order.id ?? '';
                if (orderHeaderKey) {
                  const tabId = `order-${orderHeaderKey}`;
                  const tabContent = getTabContent('ordertracking');
                  addTab({
                    id: tabId,
                    title: `Order ${orderNo}`,
                    content: tabContent ?? undefined,
                    data: { orderHeaderKey, orderNo },
                  });
                }
              }}
              filterFn={() => true}
              placeholder="Search by order number..."
              title="Order Search"
              emptyMessage={
                !orderMeetsMinChars && orderSearchText.length > 0
                  ? 'Type at least 3 characters to search...'
                  : orderSearchLoading
                    ? 'Searching...'
                    : 'Type at least 3 characters to search...'
              }
              onSearchSubmit={value => {
                const tabId = 'orders';
                const tabContent = getTabContent(tabId);
                addTab({
                  id: tabId,
                  title: 'Orders',
                  content: tabContent ?? undefined,
                  data: { initialSearch: value.trim() || undefined },
                });
              }}
              viewMore={{
                label: 'View more',
                onClick: () => {
                  const tabId = 'orders';
                  const tabContent = getTabContent(tabId);
                  addTab({
                    id: tabId,
                    title: 'Orders',
                    content: tabContent ?? undefined,
                    data: {
                      initialSearch: orderSearchText.trim() || undefined,
                    },
                  });
                },
              }}
              isLoading={orderSearchLoading}
              meetsMinChars={orderMeetsMinChars}
              minLength={3}
            />
          </div>

          <div className="relative">
            <SearchCommand
              items={customerItems}
              CardComponent={CustomerCard}
              value={customerSearchText}
              onChange={v => {
                setCustomerSearchText(v);
                setActiveSearch('customer');
              }}
              isActive={activeSearch === 'customer'}
              onSelect={customer => {
                const tabId = `business-details-${customer.customerId}`;
                const tabContent = getTabContent('business-details');
                const companyName = customer.companyName || 'Business Details';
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
              filterFn={() => true}
              placeholder="Enter name, email, phone..."
              title="Customer Search"
              emptyMessage={
                !customerMeetsMinChars && customerSearchText.length > 0
                  ? 'Type at least 3 characters to search...'
                  : customerSearchLoading
                    ? 'Searching...'
                    : 'Type at least 3 characters to search...'
              }
              onSearchSubmit={value => {
                const tabId = 'business';
                const tabContent = getTabContent(tabId);
                addTab({
                  id: tabId,
                  title: 'Business',
                  content: tabContent ?? undefined,
                  data: { initialSearch: value.trim() || undefined },
                });
              }}
              viewMore={{
                label: 'View more',
                onClick: () => {
                  const tabId = 'business';
                  const tabContent = getTabContent(tabId);
                  addTab({
                    id: tabId,
                    title: 'Business',
                    content: tabContent ?? undefined,
                    data: {
                      initialSearch: customerSearchText.trim() || undefined,
                    },
                  });
                },
              }}
              isLoading={customerSearchLoading}
              meetsMinChars={customerMeetsMinChars}
              minLength={3}
            />
          </div>
        </div>

        <QuickActions items={quickItems} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <AlertListCard />
          <SavedSearches />
        </div>

        {/* <div className="flex items-center flex-wrap gap-3">
          <PaymentModal   open={true} onClose={() => {}} />
          <CallPickUpSuccessModal />
          <DropshipSuccessModal />
          <ChargesModal />
          <SelectLevelOfServiceModal onClose={() => {}} />
          <ManageInstructionsModal />
          <ChooseItemsToCancelModal />
        </div> */}
      </div>
    </>
  );
};

export default CallCenterPersona;
