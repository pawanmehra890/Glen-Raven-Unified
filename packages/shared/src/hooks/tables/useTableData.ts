import { useQuery } from '@tanstack/react-query';
import { getTableData } from '../../api/tables';
import { QUERY_KEYS } from '../../constants';
import type { TableQueryParams, TableDataResponse } from '../../types/tables';

/**
 * Query key factory for table data
 */
export const tableDataKeys = {
  all: [QUERY_KEYS.TABLES] as const,
  lists: () => [...tableDataKeys.all, 'list'] as const,
  list: (tableType: string) => [...tableDataKeys.lists(), tableType] as const,
  query: (params: TableQueryParams) =>
    [...tableDataKeys.list(params.tableType), params] as const,
};

/**
 * Generic hook to fetch table data for any table type
 * Supports pagination, search, filters, and sorting
 */
export function useTableData<T = any>(
  params: TableQueryParams,
  options?: {
    enabled?: boolean;
    staleTime?: number;
  }
) {
  return useQuery<TableDataResponse<T>>({
    queryKey: tableDataKeys.query(params),
    queryFn: () => getTableData<T>(params),
    enabled: options?.enabled !== false,
    staleTime: options?.staleTime ?? 5 * 60 * 1000, // 5 minutes default
  });
}
