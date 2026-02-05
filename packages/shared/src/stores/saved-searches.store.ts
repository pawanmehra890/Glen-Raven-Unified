import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import type { SavedSearch } from '../types';

interface SavedSearchesState {
  searches: SavedSearch[];

  // Cache update actions (called by React Query mutations)
  setSearches: (searches: SavedSearch[]) => void;
  addSearch: (search: SavedSearch) => void;
  updateSearchInStore: (id: string, search: SavedSearch) => void;
  removeSearchFromStore: (id: string) => void;
  clearAllSearches: () => void;

  // Helper getters (for backward compatibility)
  getSearchesByTableType: (tableType: string) => SavedSearch[];
  loadSearch: (id: string) => SavedSearch | undefined;
}

export const useSavedSearchesStore = create<SavedSearchesState>()(
  devtools(
    (set, get) => ({
      searches: [],

      setSearches: (searches: SavedSearch[]) => {
        // Merge with existing searches from other table types
        set(state => {
          // Get existing searches from other table types
          const otherTableSearches = state.searches.filter(
            s =>
              !searches.some(newSearch => newSearch.tableType === s.tableType)
          );
          // Combine with new searches (replace searches for the same table type)
          return { searches: [...otherTableSearches, ...searches] };
        });
      },

      addSearch: (search: SavedSearch) => {
        set(state => ({
          searches: [...state.searches, search],
        }));
      },

      updateSearchInStore: (id: string, search: SavedSearch) => {
        set(state => ({
          searches: state.searches.map(s => (s.id === id ? search : s)),
        }));
      },

      removeSearchFromStore: (id: string) => {
        set(state => ({
          searches: state.searches.filter(s => s.id !== id),
        }));
      },

      clearAllSearches: () => {
        set({ searches: [] });
      },

      getSearchesByTableType: (tableType: string) => {
        return get().searches.filter(search => search.tableType === tableType);
      },

      loadSearch: (id: string) => {
        return get().searches.find(search => search.id === id);
      },
    }),
    { name: 'SavedSearchesStore' }
  )
);
