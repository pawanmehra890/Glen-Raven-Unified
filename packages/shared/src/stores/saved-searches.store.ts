import { create } from 'zustand';
import { persist, createJSONStorage, devtools } from 'zustand/middleware';
import type { SavedSearch, FilterValues } from '../types';

interface SavedSearchesState {
  searches: SavedSearch[];

  // Actions
  saveSearch: (
    name: string,
    tableType: string,
    filters: FilterValues
  ) => string;
  updateSearch: (
    id: string,
    updates: { name?: string; filters?: FilterValues }
  ) => void;
  deleteSearch: (id: string) => void;
  getSearchesByTableType: (tableType: string) => SavedSearch[];
  loadSearch: (id: string) => SavedSearch | undefined;
  clearAllSearches: () => void;
}

/**
 * Generate a unique ID for saved searches
 */
function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

export const useSavedSearchesStore = create<SavedSearchesState>()(
  devtools(
    persist(
      (set, get) => ({
        searches: [],

        saveSearch: (
          name: string,
          tableType: string,
          filters: FilterValues
        ) => {
          const id = generateId();
          const now = Date.now();
          const newSearch: SavedSearch = {
            id,
            name,
            tableType,
            filters,
            createdAt: now,
            updatedAt: now,
          };

          set(state => ({
            searches: [...state.searches, newSearch],
          }));

          return id;
        },

        updateSearch: (
          id: string,
          updates: { name?: string; filters?: FilterValues }
        ) => {
          set(state => ({
            searches: state.searches.map(search =>
              search.id === id
                ? {
                    ...search,
                    ...updates,
                    updatedAt: Date.now(),
                  }
                : search
            ),
          }));
        },

        deleteSearch: (id: string) => {
          set(state => ({
            searches: state.searches.filter(search => search.id !== id),
          }));
        },

        getSearchesByTableType: (tableType: string) => {
          return get().searches.filter(
            search => search.tableType === tableType
          );
        },

        loadSearch: (id: string) => {
          return get().searches.find(search => search.id === id);
        },

        clearAllSearches: () => {
          set({ searches: [] });
        },
      }),
      {
        name: 'glen_raven_saved_searches',
        storage: createJSONStorage(() => localStorage),
        partialize: state => ({
          searches: state.searches,
        }),
      }
    ),
    { name: 'SavedSearchesStore' }
  )
);
