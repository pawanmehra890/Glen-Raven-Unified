import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';
import {
  getSavedSearches,
  getSavedSearchById,
  createSavedSearch,
  updateSavedSearch,
  deleteSavedSearch,
  type CreateSavedSearchDto,
  type UpdateSavedSearchDto,
} from '../../api/saved-searches';
import { QUERY_KEYS } from '../../constants';
import { useSavedSearchesStore } from '../../stores/saved-searches.store';
import { syncToLocalStorage } from '../../utils/saved-searches-cache';
import type { SavedSearch } from '../../types';

/**
 * Query key factory for saved searches
 */
export const savedSearchesKeys = {
  all: [QUERY_KEYS.SAVED_SEARCHES] as const,
  lists: () => [...savedSearchesKeys.all, 'list'] as const,
  list: (tableType?: string) =>
    [...savedSearchesKeys.lists(), tableType] as const,
  details: () => [...savedSearchesKeys.all, 'detail'] as const,
  detail: (id: string) => [...savedSearchesKeys.details(), id] as const,
};

/**
 * Hook to fetch all saved searches, optionally filtered by table type
 */
export function useSavedSearchesQuery(tableType?: string) {
  const { setSearches } = useSavedSearchesStore();

  const query = useQuery({
    queryKey: savedSearchesKeys.list(tableType),
    queryFn: () => getSavedSearches(tableType),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  // Sync to store and localStorage when data changes
  useEffect(() => {
    if (query.data) {
      // Update Zustand store for immediate UI updates
      setSearches(query.data);
      // Sync to localStorage cache with tableType
      syncToLocalStorage(query.data, tableType);
    }
  }, [query.data, setSearches, tableType]);

  return query;
}

/**
 * Hook to fetch a single saved search by ID
 */
export function useSavedSearchQuery(id: string) {
  return useQuery({
    queryKey: savedSearchesKeys.detail(id),
    queryFn: () => getSavedSearchById(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
  });
}

/**
 * Hook to create a new saved search
 */
export function useCreateSavedSearchMutation() {
  const queryClient = useQueryClient();
  const { addSearch, setSearches } = useSavedSearchesStore();

  return useMutation({
    mutationFn: (dto: CreateSavedSearchDto) => createSavedSearch(dto),
    onMutate: async (newSearch) => {
      // Cancel outgoing refetches
      await queryClient.cancelQueries({
        queryKey: savedSearchesKeys.list(newSearch.tableType),
      });

      // Snapshot previous value
      const previousSearches = queryClient.getQueryData<SavedSearch[]>(
        savedSearchesKeys.list(newSearch.tableType)
      );

      // Optimistically update
      const optimisticSearch: SavedSearch = {
        id: `temp-${Date.now()}`,
        name: newSearch.name,
        tableType: newSearch.tableType,
        filters: newSearch.filters,
        search: newSearch.search,
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };

      queryClient.setQueryData<SavedSearch[]>(
        savedSearchesKeys.list(newSearch.tableType),
        (old = []) => [...old, optimisticSearch]
      );

      // Update Zustand store
      addSearch(optimisticSearch);

      return { previousSearches };
    },
    onSuccess: (data, variables) => {
      // Invalidate and refetch the table-specific query
      queryClient.invalidateQueries({
        queryKey: savedSearchesKeys.list(variables.tableType),
      });

      // Update Zustand store and sync to localStorage with real data
      queryClient
        .fetchQuery({
          queryKey: savedSearchesKeys.list(variables.tableType),
          queryFn: () => getSavedSearches(variables.tableType),
        })
        .then((searches) => {
          setSearches(searches);
          syncToLocalStorage(searches, variables.tableType);
        });
    },
    onError: (_error, variables, context) => {
      // Rollback on error
      if (context?.previousSearches) {
        queryClient.setQueryData(
          savedSearchesKeys.list(variables.tableType),
          context.previousSearches
        );
      }
    },
  });
}

/**
 * Hook to update an existing saved search
 */
export function useUpdateSavedSearchMutation() {
  const queryClient = useQueryClient();
  const { updateSearchInStore, setSearches } = useSavedSearchesStore();

  return useMutation({
    mutationFn: ({ id, dto }: { id: string; dto: UpdateSavedSearchDto }) =>
      updateSavedSearch(id, dto),
    onMutate: async ({ id, dto }) => {
      // Cancel outgoing refetches
      await queryClient.cancelQueries({
        queryKey: savedSearchesKeys.detail(id),
      });

      // Snapshot previous values
      const previousSearch = queryClient.getQueryData<SavedSearch>(
        savedSearchesKeys.detail(id)
      );
      const previousSearches = queryClient.getQueryData<SavedSearch[]>(
        savedSearchesKeys.list()
      );

      // Optimistically update
      if (previousSearch) {
        const optimisticSearch: SavedSearch = {
          ...previousSearch,
          ...dto,
          updatedAt: Date.now(),
        };

        queryClient.setQueryData(
          savedSearchesKeys.detail(id),
          optimisticSearch
        );

        // Update in lists
        queryClient.setQueryData<SavedSearch[]>(
          savedSearchesKeys.list(),
          (old = []) =>
            old.map((s) => (s.id === id ? optimisticSearch : s))
        );

        // Update Zustand store
        updateSearchInStore(id, optimisticSearch);
      }

      return { previousSearch, previousSearches };
    },
    onSuccess: (data) => {
      // Invalidate and refetch
      queryClient.invalidateQueries({
        queryKey: savedSearchesKeys.detail(data.id),
      });
      queryClient.invalidateQueries({
        queryKey: savedSearchesKeys.list(data.tableType),
      });

      // Update store and sync to localStorage
      queryClient
        .fetchQuery({
          queryKey: savedSearchesKeys.list(data.tableType),
          queryFn: () => getSavedSearches(data.tableType),
        })
        .then((searches) => {
          setSearches(searches);
          syncToLocalStorage(searches, data.tableType);
        });
    },
    onError: (_error, variables, context) => {
      // Rollback on error
      if (context?.previousSearch) {
        queryClient.setQueryData(
          savedSearchesKeys.detail(variables.id),
          context.previousSearch
        );
      }
      if (context?.previousSearches) {
        queryClient.setQueryData(
          savedSearchesKeys.list(),
          context.previousSearches
        );
      }
    },
  });
}

/**
 * Hook to delete a saved search
 */
export function useDeleteSavedSearchMutation() {
  const queryClient = useQueryClient();
  const { removeSearchFromStore, setSearches } = useSavedSearchesStore();

  return useMutation({
    mutationFn: (id: string) => deleteSavedSearch(id),
    onMutate: async (id) => {
      // Cancel outgoing refetches
      await queryClient.cancelQueries({
        queryKey: savedSearchesKeys.detail(id),
      });

      // Get tableType from Zustand store first (most reliable source)
      const { searches: storeSearches } = useSavedSearchesStore.getState();
      const foundSearch = storeSearches.find(s => s.id === id);
      const tableType = foundSearch?.tableType;

      // Snapshot previous values
      const previousSearch = queryClient.getQueryData<SavedSearch>(
        savedSearchesKeys.detail(id)
      );
      
      let previousSearches: SavedSearch[] | undefined;
      
      // Get previous searches from the table-specific query if tableType is known
      if (tableType) {
        previousSearches = queryClient.getQueryData<SavedSearch[]>(
          savedSearchesKeys.list(tableType)
        );
      }

      // Optimistically remove from the correct table-specific query
      if (tableType) {
        queryClient.setQueryData<SavedSearch[]>(
          savedSearchesKeys.list(tableType),
          (old = []) => old.filter((s) => s.id !== id)
        );
      }

      queryClient.removeQueries({
        queryKey: savedSearchesKeys.detail(id),
      });

      // Update Zustand store
      removeSearchFromStore(id);

      return { previousSearch, previousSearches, tableType };
    },
    onSuccess: (_data, _id, context) => {
      const tableType = context?.tableType;
      
      // Invalidate and refetch queries
      if (tableType) {
        queryClient.invalidateQueries({
          queryKey: savedSearchesKeys.list(tableType),
        });
        
        // Update store and sync to localStorage
        queryClient
          .fetchQuery({
            queryKey: savedSearchesKeys.list(tableType),
            queryFn: () => getSavedSearches(tableType),
          })
          .then((searches) => {
            setSearches(searches);
            syncToLocalStorage(searches, tableType);
          });
      } else {
        // Fallback: invalidate all
        queryClient.invalidateQueries({
          queryKey: savedSearchesKeys.list(),
        });
      }
    },
    onError: (_error, id, context) => {
      // Rollback on error
      if (context?.previousSearch) {
        queryClient.setQueryData(
          savedSearchesKeys.detail(id),
          context.previousSearch
        );
      }
      if (context?.previousSearches && context?.tableType) {
        queryClient.setQueryData(
          savedSearchesKeys.list(context.tableType),
          context.previousSearches
        );
      }
    },
  });
}
