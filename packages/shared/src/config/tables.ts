import type { TableConfig } from '../types/tables';

/**
 * Configuration for all table types
 * Add new table configurations here
 */
export const TABLE_CONFIGS: Record<string, TableConfig> = {
  orders: {
    tableType: 'orders',
    displayName: 'Orders',
    defaultPageSize: 10,
    searchableFields: ['orderId', 'customerName', 'customerId'],
    defaultSortBy: 'orderDate',
    defaultSortOrder: 'desc',
  },
  customers: {
    tableType: 'customers',
    displayName: 'Customers',
    defaultPageSize: 10,
    searchableFields: ['customerId', 'organization', 'email', 'phone'],
    defaultSortBy: 'customerId',
    defaultSortOrder: 'asc',
  },
  'order-lines': {
    tableType: 'order-lines',
    displayName: 'Order Lines',
    defaultPageSize: 10,
    searchableFields: ['productId', 'orderId', 'product'],
    defaultSortBy: 'orderDate',
    defaultSortOrder: 'desc',
  },
};

/**
 * Get table configuration by type
 */
export function getTableConfig(tableType: string): TableConfig | undefined {
  return TABLE_CONFIGS[tableType];
}

/**
 * Get default page size for a table type
 */
export function getDefaultPageSize(tableType: string): number {
  return TABLE_CONFIGS[tableType]?.defaultPageSize ?? 10;
}
