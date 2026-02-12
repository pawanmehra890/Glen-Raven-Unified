import type { FlowDefinition } from '../types.js';

/**
 * Business Flow Definitions
 * All business/customer-related breadcrumb flows
 */

export const BUSINESS_FLOWS: Record<string, FlowDefinition> = {
  // Business Details (Main)
  'business-details': {
    id: 'business-details',
    name: 'Business Details',
    contentKey: 'business-details',
    steps: [
      { label: 'Home', tabId: null },
      { label: 'Customers', tabId: null },
      {
        label: '{companyName}',
        tabId: '{tabId}',
        contentKey: 'business-details',
      },
    ],
  },

  // Business Contact (Nested under business)
  'business-contact': {
    id: 'business-contact',
    name: 'Business Contact',
    contentKey: 'business-contact',
    requiresParent: true,
    steps: [
      {
        label: '{contactName}',
        tabId: '{tabId}',
        contentKey: 'business-contact',
      },
    ],
  },

  // Product Search & Cart (Nested - order creation from business)
  'product-search-cart': {
    id: 'product-search-cart',
    name: 'Product Search & Cart',
    contentKey: 'product-search-cart',
    requiresParent: true,
    steps: [
      {
        label: 'Create Order',
        tabId: '{tabId}',
        contentKey: 'product-search-cart',
      },
    ],
  },

  // Create Business
  'create-business': {
    id: 'create-business',
    name: 'Create Business',
    contentKey: 'create-business',
    steps: [
      { label: 'Home', tabId: null },
      {
        label: 'Create Business',
        tabId: '{tabId}',
        contentKey: 'create-business',
      },
    ],
  },

  // Complete flow: Customer → Contact → Order
  'order-from-customer': {
    id: 'order-from-customer',
    name: 'Create Order from Customer',
    contentKey: 'product-search-cart',
    steps: [
      { label: 'Home', tabId: null },
      { label: 'Customers', tabId: null },
      {
        label: '{companyName}',
        tabId: '{tabId}',
        contentKey: 'business-details',
      },
      {
        label: '{contactName}',
        tabId: '{tabId}',
        contentKey: 'business-contact',
      },
      {
        label: 'Create Order',
        tabId: '{tabId}',
        contentKey: 'product-search-cart',
      },
    ],
  },
};
