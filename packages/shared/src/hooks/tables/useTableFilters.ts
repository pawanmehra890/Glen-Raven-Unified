import { useState, useEffect, useCallback, useMemo } from 'react';
import { useFilterFields } from '../filters/useFilterFields';
import { getTableConfig } from '../../config/tables';
import type { FilterValues } from '../../types';

/**
 * Hook to manage table filters, search, and pagination state
 * Provides a unified interface for table filtering
 */
export function useTableFilters(tableType: string) {
  const config = getTableConfig(tableType);
  const { data: filterFields = [], isLoading: isLoadingFilters } =
    useFilterFields(tableType);

  // State
  const [searchValue, setSearchValue] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [filters, setFilters] = useState<FilterValues>({});
  const [page, setPage] = useState(1);
  const [limit, setLimitState] = useState(config?.defaultPageSize ?? 10);

  // Wrapper to reset page when limit changes
  const setLimit = useCallback((newLimit: number) => {
    setLimitState(newLimit);
    setPage(1); // Reset to first page when limit changes
  }, []);
  const [sortBy, setSortBy] = useState<string | undefined>(
    config?.defaultSortBy
  );
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>(
    config?.defaultSortOrder ?? 'asc'
  );

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchValue);
      setPage(1); // Reset to first page when search changes
    }, 500);

    return () => clearTimeout(timer);
  }, [searchValue]);

  // Reset page when filters change
  useEffect(() => {
    setPage(1);
  }, [filters]);

  // Handlers
  const handleSearchChange = useCallback((value: string) => {
    setSearchValue(value);
  }, []);

  const handleFiltersChange = useCallback((newFilters: FilterValues) => {
    setFilters(newFilters);
  }, []);

  const handleClearFilters = useCallback(() => {
    setFilters({});
    setSearchValue('');
    setPage(1);
    // Reset limit to default page size
    setLimitState(config?.defaultPageSize ?? 10);
  }, [config?.defaultPageSize]);

  const handleSetFiltersAndSearch = useCallback(
    (newFilters: FilterValues, newSearch?: string) => {
      const searchStr = newSearch || '';
      setFilters(newFilters);
      setSearchValue(searchStr);
      setDebouncedSearch(searchStr); // Sync immediately when loading saved search so queryParams (and table) update without delay
      setPage(1);
    },
    []
  );

  const handlePageChange = useCallback((newPage: number) => {
    setPage(newPage);
  }, []);

  const handleSortChange = useCallback(
    (newSortBy: string, newSortOrder?: 'asc' | 'desc') => {
      setSortBy(newSortBy);
      if (newSortOrder) {
        setSortOrder(newSortOrder);
      } else {
        // Toggle if same field
        setSortOrder(prev =>
          newSortBy === sortBy && prev === 'asc' ? 'desc' : 'asc'
        );
      }
      setPage(1);
    },
    [sortBy]
  );

  // Check if any filters or search are applied (using immediate searchValue for UI responsiveness)
  const hasActiveFilters = useMemo(() => {
    if (searchValue) return true; // Use immediate searchValue instead of debouncedSearch for instant UI feedback
    return Object.values(filters).some(v => {
      if (Array.isArray(v)) return v.length > 0;
      return v !== undefined && v !== null && String(v) !== '';
    });
  }, [filters, searchValue]);

  // Check if filter fields (excluding search) are applied - for filter icon indicator
  const hasFilterFieldsApplied = useMemo(() => {
    return Object.values(filters).some(v => {
      if (Array.isArray(v)) return v.length > 0;
      return v !== undefined && v !== null && String(v) !== '';
    });
  }, [filters]);

  // Query params for API calls
  const queryParams = useMemo(
    () => ({
      tableType,
      page,
      limit,
      search: debouncedSearch || undefined,
      filters: Object.keys(filters).length > 0 ? filters : undefined,
      sortBy,
      sortOrder,
    }),
    [tableType, page, limit, debouncedSearch, filters, sortBy, sortOrder]
  );

  return {
    // State
    searchValue,
    debouncedSearch,
    filters,
    page,
    limit,
    sortBy,
    sortOrder,
    filterFields,
    isLoadingFilters,
    hasActiveFilters,
    hasFilterFieldsApplied,

    // Handlers
    setSearchValue: handleSearchChange,
    setFilters: handleFiltersChange,
    setFiltersAndSearch: handleSetFiltersAndSearch,
    clearFilters: handleClearFilters,
    setPage: handlePageChange,
    setLimit,
    setSortBy: handleSortChange,

    // Query params for API
    queryParams,
  };
}
