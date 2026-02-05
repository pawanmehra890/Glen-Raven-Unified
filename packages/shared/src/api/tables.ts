// TODO: Uncomment when API is ready
// import { apiClient } from './axios.config';
import type { TableQueryParams, TableDataResponse } from '../types/tables';
import type { ApiResponse, PaginatedResponse } from '../types';
import { getMockTableData } from '../mocks/table-data';

/**
 * Get table data with filters, search, and pagination
 * Generic function that works for any table type
 */
export async function getTableData<T = any>(
  params: TableQueryParams
): Promise<PaginatedResponse<T>> {
  // TODO: Uncomment when API is ready
  // const { tableType, page, limit, search, filters, sortBy, sortOrder } = params;
  // const queryParams = new URLSearchParams({
  //   page: page.toString(),
  //   limit: limit.toString(),
  // });
  // if (search) queryParams.append('search', search);
  // if (sortBy) queryParams.append('sortBy', sortBy);
  // if (sortOrder) queryParams.append('sortOrder', sortOrder);
  // if (filters) {
  //   Object.entries(filters).forEach(([key, value]) => {
  //     if (Array.isArray(value)) {
  //       value.forEach(v => queryParams.append(`filters[${key}][]`, v));
  //     } else {
  //       queryParams.append(`filters[${key}]`, value);
  //     }
  //   });
  // }
  // const { data } = await apiClient.get<ApiResponse<PaginatedResponse<T>>>(
  //   `/tables/${tableType}?${queryParams.toString()}`
  // );
  // return data.data;

  // Mock implementation - Remove when API is ready
  await new Promise(resolve => setTimeout(resolve, 500));

  // Get mock data from centralized mock file (create a copy to avoid mutating original)
  let allData: T[] = JSON.parse(JSON.stringify(getMockTableData(params.tableType))) as T[];

  // Apply search filter
  if (params.search && allData.length > 0) {
    const searchLower = params.search.toLowerCase();
    // Get searchable fields from first item (assuming all items have same structure)
    const searchableFields = Object.keys(allData[0] as Record<string, any>);
    allData = allData.filter(item => {
      const itemObj = item as Record<string, any>;
      return searchableFields.some(field => {
        const value = itemObj[field];
        return value && String(value).toLowerCase().includes(searchLower);
      });
    });
  }

  // Apply filters
  if (params.filters && Object.keys(params.filters).length > 0) {
    allData = allData.filter(item => {
      const itemObj = item as Record<string, any>;
      return Object.entries(params.filters!).every(([key, filterValue]) => {
        // Map filter keys to actual data field names
        // e.g., 'orderId' -> 'Order ID', 'customerName' -> 'Customer Name'
        const fieldMap: Record<string, string> = {
          orderId: 'Order ID',
          customerId: 'Customer ID',
          customerName: 'Customer Name',
          postalCode: 'Postal Code',
          status: 'Status',
          orderDate: 'Order Date',
          organization: 'Organization',
          phone: 'Phone',
          email: 'Email ID',
          address: 'Address',
          productId: 'Product ID',
          product: 'Product',
          fulfillmentMethod: 'Fulfillment Method',
          shipNode: 'Ship Node',
        };
        
        const dataField = fieldMap[key] || key;
        const itemValue = itemObj[dataField];
        
        if (Array.isArray(filterValue)) {
          if (filterValue.length === 0) return true;
          return filterValue.some(fv => {
            const fvStr = String(fv).toLowerCase();
            const itemStr = String(itemValue || '').toLowerCase();
            // For multiselect, check if the filter value matches any part of the item value
            // or if it's an exact match
            return itemStr.includes(fvStr) || itemStr === fvStr;
          });
        }
        
        // Handle single value filters
        if (filterValue) {
          const filterStr = String(filterValue).toLowerCase();
          const itemStr = String(itemValue || '').toLowerCase();
          return itemStr.includes(filterStr) || itemStr === filterStr;
        }
        
        return true;
      });
    });
  }

  // Apply sorting
  if (params.sortBy && allData.length > 0) {
    const sortBy = params.sortBy;
    const sortOrder = params.sortOrder || 'asc';
    allData.sort((a, b) => {
      const aVal = (a as Record<string, any>)[sortBy];
      const bVal = (b as Record<string, any>)[sortBy];
      if (aVal === bVal) return 0;
      const comparison = aVal > bVal ? 1 : -1;
      return sortOrder === 'asc' ? comparison : -comparison;
    });
  }

  // Apply pagination
  const total = allData.length;
  const totalPages = Math.ceil(total / params.limit);
  const startIndex = (params.page - 1) * params.limit;
  const endIndex = startIndex + params.limit;
  const paginatedData = allData.slice(startIndex, endIndex);

  return {
    items: paginatedData,
    total,
    page: params.page,
    limit: params.limit,
    totalPages,
    hasNext: params.page < totalPages,
    hasPrev: params.page > 1,
  };
}
