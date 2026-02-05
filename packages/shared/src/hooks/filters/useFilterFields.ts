import { useQuery } from '@tanstack/react-query';
import { getFilterFields, getFilterOptions } from '../../api/filter-options';
import { QUERY_KEYS } from '../../constants';
import type { FilterField, FilterFieldOption } from '../../types';

/**
 * Query key factory for filter fields
 */
export const filterFieldsKeys = {
  all: [QUERY_KEYS.FILTER_FIELDS] as const,
  lists: () => [...filterFieldsKeys.all, 'list'] as const,
  list: (tableType: string) =>
    [...filterFieldsKeys.lists(), tableType] as const,
  options: () => [...filterFieldsKeys.all, 'options'] as const,
  option: (tableType: string, fieldKey: string, search?: string) =>
    [...filterFieldsKeys.options(), tableType, fieldKey, search] as const,
};

/**
 * Hook to fetch filter fields for a table type
 */
export function useFilterFields(tableType: string) {
  return useQuery<FilterField[]>({
    queryKey: filterFieldsKeys.list(tableType),
    queryFn: () => getFilterFields(tableType),
    staleTime: 10 * 60 * 1000, // 10 minutes - filter fields don't change often
  });
}

/**
 * Hook to fetch filter options for a specific field
 * Useful for dynamic options that depend on search
 */
export function useFilterOptions(
  tableType: string,
  fieldKey: string,
  search?: string,
  options?: {
    enabled?: boolean;
  }
) {
  return useQuery<FilterFieldOption[]>({
    queryKey: filterFieldsKeys.option(tableType, fieldKey, search),
    queryFn: () => getFilterOptions(tableType, fieldKey, search),
    enabled: options?.enabled !== false && !!fieldKey,
    staleTime: 2 * 60 * 1000, // 2 minutes
  });
}
