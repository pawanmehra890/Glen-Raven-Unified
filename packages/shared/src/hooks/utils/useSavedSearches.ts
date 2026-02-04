import { useMemo } from 'react';
import { useSavedSearchesStore } from '@glen-raven/shared/stores';
import {
  validateFilters,
  sanitizeFilters,
  isDuplicateName,
} from '../../schemas/filter-validator';
import type { FilterField, FilterValues, SavedSearch } from '../../types';

interface UseSavedSearchesOptions {
  tableType: string;
  filterFields: FilterField[];
}

interface UseSavedSearchesReturn {
  savedSearches: SavedSearch[];
  saveSearch: (
    name: string,
    filters: FilterValues
  ) => { success: boolean; id?: string; error?: string };
  updateSearch: (
    id: string,
    updates: { name?: string; filters?: FilterValues }
  ) => { success: boolean; error?: string };
  deleteSearch: (id: string) => void;
  loadSearch: (id: string) => FilterValues | null;
  isDuplicateName: (name: string, excludeId?: string) => boolean;
  isLoading: boolean;
}

/**
 * Custom hook for managing saved searches for a specific table type
 * Uses Zod for filter validation
 */
export function useSavedSearches({
  tableType,
  filterFields,
}: UseSavedSearchesOptions): UseSavedSearchesReturn {
  const {
    searches,
    saveSearch: storeSaveSearch,
    updateSearch: storeUpdateSearch,
    deleteSearch: storeDeleteSearch,
    getSearchesByTableType,
    loadSearch: storeLoadSearch,
  } = useSavedSearchesStore();

  // Get searches filtered by table type
  const savedSearches = useMemo(
    () => getSearchesByTableType(tableType),
    [getSearchesByTableType, tableType]
  );

  const saveSearch = (
    name: string,
    filters: FilterValues
  ): { success: boolean; id?: string; error?: string } => {
    // Validate name
    if (!name || name.trim().length === 0) {
      return { success: false, error: 'Search name is required' };
    }

    // Check for duplicate names
    if (isDuplicateName(name, tableType, searches)) {
      return {
        success: false,
        error: 'A saved search with this name already exists',
      };
    }

    // Validate and sanitize filters using Zod
    const validation = validateFilters(filters, filterFields);
    if (!validation.valid) {
      return {
        success: false,
        error: `Invalid filters: ${validation.errors.join(', ')}`,
      };
    }

    const sanitizedFilters = sanitizeFilters(filters, filterFields);

    // Save to store
    const id = storeSaveSearch(name.trim(), tableType, sanitizedFilters);
    return { success: true, id };
  };

  const updateSearch = (
    id: string,
    updates: { name?: string; filters?: FilterValues }
  ): { success: boolean; error?: string } => {
    const search = storeLoadSearch(id);
    if (!search) {
      return { success: false, error: 'Saved search not found' };
    }

    // Validate name if provided
    if (updates.name !== undefined) {
      if (!updates.name || updates.name.trim().length === 0) {
        return { success: false, error: 'Search name is required' };
      }

      // Check for duplicate names (excluding current search)
      if (isDuplicateName(updates.name, tableType, searches, id)) {
        return {
          success: false,
          error: 'A saved search with this name already exists',
        };
      }
    }

    // Validate and sanitize filters using Zod if provided
    if (updates.filters !== undefined) {
      const validation = validateFilters(updates.filters, filterFields);
      if (!validation.valid) {
        return {
          success: false,
          error: `Invalid filters: ${validation.errors.join(', ')}`,
        };
      }

      updates.filters = sanitizeFilters(updates.filters, filterFields);
    }

    // Update in store
    storeUpdateSearch(id, {
      name: updates.name?.trim(),
      filters: updates.filters,
    });

    return { success: true };
  };

  const deleteSearch = (id: string): void => {
    storeDeleteSearch(id);
  };

  const loadSearch = (id: string): FilterValues | null => {
    const search = storeLoadSearch(id);
    if (!search || search.tableType !== tableType) {
      return null;
    }

    // Validate and sanitize filters when loading using Zod (in case schema changed)
    const sanitized = sanitizeFilters(search.filters, filterFields);
    return sanitized;
  };

  const checkDuplicateName = (name: string, excludeId?: string): boolean => {
    return isDuplicateName(name, tableType, searches, excludeId);
  };

  return {
    savedSearches,
    saveSearch,
    updateSearch,
    deleteSearch,
    loadSearch,
    isDuplicateName: checkDuplicateName,
    isLoading: false, // For future API integration
  };
}
