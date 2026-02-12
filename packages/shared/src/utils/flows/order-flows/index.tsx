import type { FlowDefinition } from '../types.js';

/**
 * Order Flow Definitions
 * All order-related breadcrumb flows
 */

export const ORDER_FLOWS: Record<string, FlowDefinition> = {
  // Draft Order Creation
  'draft-order': {
    id: 'draft-order',
    name: 'Draft Order',
    contentKey: 'draft-order',
    steps: [
      { label: 'Home', tabId: null },
      {
        label: 'Draft Order ID #{orderNumber}',
        tabId: '{tabId}',
        contentKey: 'draft-order',
      },
    ],
  },

  // Order Details
  'order-details': {
    id: 'order-details',
    name: 'Order Details',
    contentKey: 'order-details',
    steps: [
      { label: 'Home', tabId: null },
      { label: 'Orders', tabId: null },
      {
        label: 'Order #{orderNumber}',
        tabId: '{tabId}',
        contentKey: 'order-details',
      },
    ],
  },

  // Order Search
  'order-search': {
    id: 'order-search',
    name: 'Order Search',
    contentKey: 'orders',
    steps: [
      { label: 'Home', tabId: null },
      { label: 'Orders', tabId: '{tabId}', contentKey: 'orders' },
    ],
  },

  // Order Tracking
  'order-tracking': {
    id: 'order-tracking',
    name: 'Order Tracking',
    contentKey: 'order-tracking',
    steps: [
      { label: 'Home', tabId: null },
      {
        label: 'Order Tracking',
        tabId: '{tabId}',
        contentKey: 'order-tracking',
      },
    ],
  },
};
