import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';
import {
  getSavedSearches,
  getSavedSearchById,
  createSavedSearchFromFilters,
  updateSavedSearch,
  deleteSavedSearch,
  getLandingPageSavedSearchList,
  type CreateSavedSearchDto,
  type UpdateSavedSearchDto,
} from '../../api/saved-searches';
import { useAuthStore } from '../../stores/auth.store';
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
  const loginId =
    (useAuthStore(state => state.user?.email ?? state.user?.id) as string) ??
    '';

  const query = useQuery({
    queryKey: [...savedSearchesKeys.list(tableType), loginId],
    queryFn: () => getSavedSearches(tableType, loginId),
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

  const loginId = useAuthStore(
    state => state.user?.email ?? state.user?.id ?? ''
  ) as string;

  const listKeyWithLogin = (tableType?: string) =>
    [...savedSearchesKeys.list(tableType), loginId] as const;

  return useMutation({
    mutationFn: (dto: CreateSavedSearchDto) =>
      createSavedSearchFromFilters(dto, loginId),
    onMutate: async newSearch => {
      const listKey = listKeyWithLogin(newSearch.tableType);

      await queryClient.cancelQueries({ queryKey: listKey });

      const previousSearches = queryClient.getQueryData<SavedSearch[]>(listKey);

      const optimisticSearch: SavedSearch = {
        id: `temp-${Date.now()}`,
        name: newSearch.name,
        tableType: newSearch.tableType,
        filters: newSearch.filters,
        search: newSearch.search,
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };

      queryClient.setQueryData<SavedSearch[]>(listKey, (old = []) => [
        ...old,
        optimisticSearch,
      ]);

      addSearch(optimisticSearch);

      return { previousSearches };
    },
    onSuccess: (data, variables) => {
      const listKey = listKeyWithLogin(variables.tableType);
      const old = queryClient.getQueryData<SavedSearch[]>(listKey) ?? [];
      // Replace optimistic (temp) entry with real data
      const updatedList = [
        ...old.filter(s => !s.id.startsWith('temp-') && s.id !== data.id),
        data,
      ];
      queryClient.setQueryData(listKey, updatedList);
      addSearch(data);
      setSearches(updatedList);
      syncToLocalStorage(updatedList, variables.tableType);
    },
    onError: (_error, variables, context) => {
      if (context?.previousSearches) {
        queryClient.setQueryData(
          listKeyWithLogin(variables.tableType),
          context.previousSearches
        );
      }
    },
  });
}

/** Variables for update saved search mutation */
export interface UpdateSavedSearchVariables {
  id: string;
  dto: UpdateSavedSearchDto;
  tableType?: string;
  currentName?: string;
  existingFilters?: import('../../types').FilterValues;
  existingSearch?: string;
}

/**
 * Hook to update an existing saved search
 */
export function useUpdateSavedSearchMutation() {
  const queryClient = useQueryClient();
  const { updateSearchInStore, setSearches } = useSavedSearchesStore();

  const loginId =
    (useAuthStore(state => state.user?.email ?? state.user?.id) as string) ??
    '';

  const listKeyWithLogin = (tableType?: string) =>
    [...savedSearchesKeys.list(tableType), loginId] as const;

  return useMutation({
    mutationFn: ({
      id,
      dto,
      tableType,
      currentName,
      existingFilters,
      existingSearch,
    }: UpdateSavedSearchVariables) =>
      updateSavedSearch(id, dto, {
        loginId,
        tableType,
        currentName,
        existingFilters,
        existingSearch,
      }),
    onMutate: async ({ id, dto, tableType }) => {
      const listKey = tableType ? listKeyWithLogin(tableType) : undefined;

      await queryClient.cancelQueries({
        queryKey: savedSearchesKeys.detail(id),
      });
      if (listKey) {
        await queryClient.cancelQueries({ queryKey: listKey });
      }

      const previousSearch = queryClient.getQueryData<SavedSearch>(
        savedSearchesKeys.detail(id)
      );
      const previousSearches = listKey
        ? queryClient.getQueryData<SavedSearch[]>(listKey)
        : undefined;

      if (previousSearch || (tableType && previousSearches)) {
        const base = previousSearch ?? previousSearches?.find(s => s.id === id);
        const optimisticSearch: SavedSearch = base
          ? { ...base, ...dto, updatedAt: Date.now() }
          : {
              id,
              name: '',
              tableType: tableType!,
              filters: {},
              createdAt: 0,
              updatedAt: Date.now(),
              ...dto,
            };

        queryClient.setQueryData(
          savedSearchesKeys.detail(id),
          optimisticSearch
        );
        if (listKey && previousSearches) {
          queryClient.setQueryData<SavedSearch[]>(listKey, (old = []) =>
            old.map(s => (s.id === id ? optimisticSearch : s))
          );
        }
        updateSearchInStore(id, optimisticSearch);
      }

      return { previousSearch, previousSearches };
    },
    onSuccess: data => {
      queryClient.invalidateQueries({
        queryKey: savedSearchesKeys.detail(data.id),
      });
      queryClient.invalidateQueries({
        queryKey: listKeyWithLogin(data.tableType),
      });

      queryClient
        .fetchQuery({
          queryKey: listKeyWithLogin(data.tableType),
          queryFn: () => getSavedSearches(data.tableType, loginId),
        })
        .then(searches => {
          setSearches(searches);
          syncToLocalStorage(searches, data.tableType);
        });
    },
    onError: (_error, variables, context) => {
      if (context?.previousSearch) {
        queryClient.setQueryData(
          savedSearchesKeys.detail(variables.id),
          context.previousSearch
        );
      }
      if (context?.previousSearches && variables.tableType !== undefined) {
        queryClient.setQueryData(
          listKeyWithLogin(variables.tableType),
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

  const loginId =
    (useAuthStore(state => state.user?.email ?? state.user?.id) as string) ??
    '';

  const listKeyWithLogin = (tableType?: string) =>
    [...savedSearchesKeys.list(tableType), loginId] as const;

  return useMutation({
    mutationFn: (id: string) => deleteSavedSearch(id),
    onMutate: async id => {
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
      const listKey = tableType ? listKeyWithLogin(tableType) : undefined;
      if (listKey) {
        previousSearches = queryClient.getQueryData<SavedSearch[]>(listKey);
      }

      // Optimistically remove from the correct table-specific query
      if (listKey) {
        queryClient.setQueryData<SavedSearch[]>(listKey, (old = []) =>
          old.filter(s => s.id !== id)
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

      if (tableType) {
        const listKey = listKeyWithLogin(tableType);
        queryClient.invalidateQueries({ queryKey: listKey });

        queryClient
          .fetchQuery({
            queryKey: listKey,
            queryFn: () => getSavedSearches(tableType, loginId),
          })
          .then(searches => {
            setSearches(searches);
            syncToLocalStorage(searches, tableType);
          });
      } else {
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
          listKeyWithLogin(context.tableType),
          context.previousSearches
        );
      }
    },
  });
}

export const landingPageSavedSearchesKeys = {
  all: [QUERY_KEYS.LANDING_PAGE_SAVED_SEARCHES] as const,
  list: () => [...landingPageSavedSearchesKeys.all, 'list'] as const,
};

/**
 * Hook to fetch saved search list for the landing page card.
 * Same pattern as useAlertsAndExceptions: auth (loginId, userToken) is read inside the API.
 */
export function useLandingPageSavedSearches() {
  const loginId = useAuthStore(state => state.loginId);
  const userToken = useAuthStore(state => state.userToken);

  return useQuery({
    queryKey: landingPageSavedSearchesKeys.list(),
    queryFn: () => getLandingPageSavedSearchList(),
    staleTime: 5 * 60 * 1000, // 5 minutes
    enabled: !!loginId && !!userToken,
  });
}
