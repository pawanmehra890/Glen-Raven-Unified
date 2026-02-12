import type { BreadcrumbItem } from '../../stores/tabs.store';

/**
 * Base Breadcrumb Items
 * Common breadcrumb items used across all flows
 */
export const BASE_BREADCRUMBS = {
  HOME: { label: 'Home', tabId: null } as BreadcrumbItem,
  CUSTOMERS: { label: 'Customers', tabId: null } as BreadcrumbItem,
  ORDERS: { label: 'Orders', tabId: null } as BreadcrumbItem,
} as const;
