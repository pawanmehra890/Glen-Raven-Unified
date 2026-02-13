import { useMemo, useCallback, useEffect } from 'react';
import {
  useSavedSearchesQuery,
  useCreateSavedSearchMutation,
  useUpdateSavedSearchMutation,
  useDeleteSavedSearchMutation,
} from '../saved-searches/useSavedSearchesQuery';
import {
  validateFilters,
  sanitizeFilters,
  isDuplicateName,
} from '../../schemas/filter-validator';
import { useSavedSearchesStore } from '../../stores/saved-searches.store';
import { loadFromLocalStorage } from '../../utils/saved-searches-cache';
import type { FilterField, FilterValues, SavedSearch } from '../../types';

interface UseSavedSearchesOptions {
  tableType: string;
  filterFields: FilterField[];
}

interface UseSavedSearchesReturn {
  savedSearches: SavedSearch[];
  saveSearch: (
    name: string,
    filters: FilterValues,
    search?: string
  ) => Promise<SavedSearch>;
  updateSearch: (
    id: string,
    updates: { name?: string; filters?: FilterValues; search?: string }
  ) => Promise<SavedSearch>;
  deleteSearch: (id: string) => Promise<void>;
  loadSearch: (id: string) => { filters: FilterValues; search?: string } | null;
  isDuplicateName: (name: string, excludeId?: string) => boolean;
  isLoading: boolean;
  error: Error | null;
}

/**
 * Custom hook for managing saved searches for a specific table type
 * Uses React Query for API calls and Zod for filter validation
 */
export function useSavedSearches({
  tableType,
  filterFields,
}: UseSavedSearchesOptions): UseSavedSearchesReturn {
  // Fetch saved searches from API
  const {
    data: allSearches = [],
    isLoading: isLoadingQuery,
    error: queryError,
  } = useSavedSearchesQuery(tableType);

  // Get searches from Zustand store (for immediate UI updates)
  const {
    searches: storeSearches,
    getSearchesByTableType,
    setSearches,
  } = useSavedSearchesStore();

  // Sync API data to store when it arrives
  useEffect(() => {
    if (allSearches.length > 0) {
      setSearches(allSearches);
    }
  }, [allSearches, setSearches]);

  // Use API data if available, otherwise fall back to store (for optimistic updates)
  const searches: SavedSearch[] =
    allSearches.length > 0 ? allSearches : storeSearches;

  // Get searches filtered by table type
  const savedSearches = useMemo(
    () => getSearchesByTableType(tableType),
    [getSearchesByTableType, tableType, searches]
  );

  // Mutations
  const createMutation = useCreateSavedSearchMutation();
  const updateMutation = useUpdateSavedSearchMutation();
  const deleteMutation = useDeleteSavedSearchMutation();

  const saveSearch = useCallback(
    async (
      name: string,
      filters: FilterValues,
      search?: string
    ): Promise<SavedSearch> => {
      // Validate name
      if (!name || name.trim().length === 0) {
        throw new Error('Search name is required');
      }

      // Check for duplicate names
      if (isDuplicateName(name, tableType, searches)) {
        throw new Error('A saved search with this name already exists');
      }

      // Validate and sanitize filters using Zod
      const validation = validateFilters(filters, filterFields);
      if (!validation.valid) {
        throw new Error(`Invalid filters: ${validation.errors.join(', ')}`);
      }

      const sanitizedFilters = sanitizeFilters(filters, filterFields);

      return await createMutation.mutateAsync({
        name: name.trim(),
        tableType,
        filters: sanitizedFilters,
        search: search?.trim() || undefined,
      });
    },
    [tableType, filterFields, searches, createMutation]
  );

  const updateSearch = useCallback(
    async (
      id: string,
      updates: { name?: string; filters?: FilterValues; search?: string }
    ): Promise<SavedSearch> => {
      const search = searches.find(s => s.id === id);
      if (!search) {
        throw new Error('Saved search not found');
      }

      // Validate name if provided
      if (updates.name !== undefined) {
        if (!updates.name || updates.name.trim().length === 0) {
          throw new Error('Search name is required');
        }

        // Check for duplicate names (excluding current search)
        if (isDuplicateName(updates.name, tableType, searches, id)) {
          throw new Error('A saved search with this name already exists');
        }
      }

      // Validate and sanitize filters using Zod if provided
      let sanitizedFilters = updates.filters;
      if (updates.filters !== undefined) {
        const validation = validateFilters(updates.filters, filterFields);
        if (!validation.valid) {
          throw new Error(`Invalid filters: ${validation.errors.join(', ')}`);
        }

        sanitizedFilters = sanitizeFilters(updates.filters, filterFields);
      }

      return await updateMutation.mutateAsync({
        id,
        dto: {
          name: updates.name?.trim(),
          filters: sanitizedFilters,
          search:
            updates.search !== undefined
              ? updates.search?.trim() || undefined
              : undefined,
        },
        tableType,
        currentName: search.name,
        existingFilters: search.filters,
        existingSearch: search.search,
      });
    },
    [tableType, filterFields, searches, updateMutation]
  );

  const deleteSearch = useCallback(
    async (id: string): Promise<void> => {
      await deleteMutation.mutateAsync(id);
    },
    [deleteMutation]
  );

  const loadSearch = useCallback(
    (id: string): { filters: FilterValues; search?: string } | null => {
      const search = searches.find(s => s.id === id);
      if (!search || search.tableType !== tableType) {
        return null;
      }

      // Validate and sanitize filters when loading using Zod (in case schema changed)
      const sanitized = sanitizeFilters(search.filters, filterFields);
      return {
        filters: sanitized,
        search: search.search,
      };
    },
    [searches, tableType, filterFields]
  );

  const checkDuplicateName = useCallback(
    (name: string, excludeId?: string): boolean => {
      return isDuplicateName(name, tableType, searches, excludeId);
    },
    [tableType, searches]
  );

  // Load from localStorage on mount if no API data
  useEffect(() => {
    if (allSearches.length === 0 && storeSearches.length === 0) {
      const cached = loadFromLocalStorage(tableType);
      if (cached.length > 0) {
        // Initialize store with cached data
        setSearches(cached);
      }
    }
  }, [allSearches.length, storeSearches.length, setSearches, tableType]);

  return {
    savedSearches,
    saveSearch,
    updateSearch,
    deleteSearch,
    loadSearch,
    isDuplicateName: checkDuplicateName,
    isLoading:
      isLoadingQuery ||
      createMutation.isPending ||
      updateMutation.isPending ||
      deleteMutation.isPending,
    error:
      queryError ||
      createMutation.error ||
      updateMutation.error ||
      deleteMutation.error ||
      null,
  };
}
