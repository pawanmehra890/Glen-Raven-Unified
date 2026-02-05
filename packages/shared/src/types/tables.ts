import type { PaginatedResponse } from './api';
import type { FilterField, FilterValues } from './filters';

/**
 * Standard props interface for table components
 * All table components should accept these props
 */
export interface TableComponentProps<T = any> {
  data: T[];
  loading?: boolean;
  error?: Error | null;
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
    onPageChange: (page: number) => void;
    onLimitChange?: (limit: number) => void;
  };
  onRowClick?: (row: T) => void;
  onCellClick?: (row: T, field: string) => void;
}

/**
 * Table query parameters for API calls
 */
export interface TableQueryParams {
  tableType: string;
  page: number;
  limit: number;
  search?: string;
  filters?: FilterValues;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

/**
 * Table configuration
 */
export interface TableConfig {
  tableType: string;
  displayName: string;
  defaultPageSize: number;
  searchableFields: string[];
  defaultSortBy?: string;
  defaultSortOrder?: 'asc' | 'desc';
}

/**
 * Response type for table data API
 */
export type TableDataResponse<T> = PaginatedResponse<T>;
