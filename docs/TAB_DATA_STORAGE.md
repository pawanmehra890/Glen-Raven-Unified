# Tab Data Storage

This document explains how to store and retrieve custom data with tabs in the application.

## Overview

The tab store now supports storing custom data with each tab. This data is:
- Serializable (stored in localStorage)
- Accessible from any component
- Persists across page refreshes
- Can be updated independently from tab content

## API

### Storing Data When Creating a Tab

When you create a tab using `addTab`, you can include a `data` property:

```typescript
import { useTabsStore } from '@glen-raven/shared';

const { addTab } = useTabsStore();

addTab({
  id: 'my-tab-id',
  title: 'My Tab',
  content: <MyComponent />,
  data: {
    DraftOrderFlag: 'Y',
    OrderDate: '2026-01-27T12:33:08-05:00',
    OrderHeaderKey: '202601271233086557266055',
    OrderNo: 'Y105224646',
    // Any other serializable data
  },
});
```

### Updating Tab Data

You can update tab data after the tab has been created:

```typescript
import { useTabsStore } from '@glen-raven/shared';

const { updateTabData } = useTabsStore();

// Update specific fields (merges with existing data)
updateTabData('my-tab-id', {
  OrderStatus: 'confirmed',
  UpdatedAt: new Date().toISOString(),
});
```

### Retrieving Tab Data

You can retrieve tab data from any component:

```typescript
import { useTabsStore } from '@glen-raven/shared';

const MyComponent = () => {
  const getTabData = useTabsStore(state => state.getTabData);
  const activeTabId = useTabsStore(state => state.activeTabId);

  // Get data for the active tab
  const tabData = getTabData(activeTabId);

  // Get data for a specific tab
  const specificTabData = getTabData('draft-order-Y105224646');

  return (
    <div>
      {tabData && (
        <>
          <p>Order No: {tabData.OrderNo}</p>
          <p>Order Date: {tabData.OrderDate}</p>
          <p>Draft: {tabData.DraftOrderFlag}</p>
        </>
      )}
    </div>
  );
};
```

### Alternative: Using Selector

For better performance with frequently updating components:

```typescript
import { useTabsStore } from '@glen-raven/shared';

const MyComponent = () => {
  // Only re-render when this specific tab's data changes
  const orderNo = useTabsStore(
    state => state.tabs.find(t => t.id === 'my-tab-id')?.data?.OrderNo
  );

  return <div>Order No: {orderNo}</div>;
};
```

## Example: Draft Order Flow

Here's a complete example from the call center persona:

```typescript
// 1. Create draft order and store data with the tab
const { mutate: createDraftOrder } = useCreateDraftOrder({
  onSuccess: response => {
    const tabId = `draft-order-${response.Order.OrderNo}`;
    const tabContent = getTabContent(tabId, { draftOrderData: response });

    addTab({
      id: tabId,
      title: `Draft Order ID #${response.Order.OrderNo}`,
      content: tabContent,
      data: {
        DraftOrderFlag: response.Order.DraftOrderFlag,
        OrderDate: response.Order.OrderDate,
        OrderHeaderKey: response.Order.OrderHeaderKey,
        OrderNo: response.Order.OrderNo,
      },
    });
  },
});

// 2. Later, retrieve the data in any component
const OrderDetailsComponent = () => {
  const activeTabId = useTabsStore(state => state.activeTabId);
  const getTabData = useTabsStore(state => state.getTabData);
  
  const orderData = getTabData(activeTabId);
  
  if (!orderData) return null;
  
  return (
    <div>
      <h2>Order: {orderData.OrderNo}</h2>
      <p>Date: {orderData.OrderDate}</p>
      <p>Status: {orderData.DraftOrderFlag === 'Y' ? 'Draft' : 'Confirmed'}</p>
    </div>
  );
};
```

## Important Notes

1. **Data must be serializable** - Only store JSON-serializable data (strings, numbers, booleans, arrays, objects). Do not store functions, React components, or circular references.

2. **Performance** - Use selectors when possible to avoid unnecessary re-renders.

3. **Persistence** - Tab data is automatically persisted to localStorage and will survive page refreshes.

4. **Merging** - `updateTabData` merges new data with existing data using spread operator. To remove a field, explicitly set it to `undefined`.

## Use Cases

- Storing order information (Order ID, customer details, status)
- Tracking form state across navigation
- Storing search filters or parameters
- Caching API response data for quick access
- Managing workflow state (step number, completion status)
