// TODO: Uncomment when API is ready
// import { apiClient } from './axios.config';
// import type { ApiResponse } from '../types';
import type { SavedSearch, FilterValues } from '../types';

// Mock storage key - Remove when API is ready
function getMockStorageKey(tableType?: string): string {
  if (tableType) {
    return `glen_raven_saved_searches_mock_${tableType}`;
  }
  return 'glen_raven_saved_searches_mock';
}

/**
 * DTOs for API requests
 */
export interface CreateSavedSearchDto {
  name: string;
  tableType: string;
  filters: FilterValues;
  search?: string;
}

export interface UpdateSavedSearchDto {
  name?: string;
  filters?: FilterValues;
  search?: string;
}

/**
 * Get all saved searches, optionally filtered by table type
 */
export async function getSavedSearches(
  tableType?: string
): Promise<SavedSearch[]> {
  // TODO: Uncomment when API is ready
  // const params = tableType ? { tableType } : {};
  // const { data } = await apiClient.get<ApiResponse<SavedSearch[]>>(
  //   '/saved-searches',
  //   { params }
  // );
  // return data.data;

  // Mock implementation - Remove when API is ready
  await new Promise(resolve => setTimeout(resolve, 300));
  
  if (tableType) {
    // Read from table-specific key
    const stored = localStorage.getItem(getMockStorageKey(tableType));
    return stored ? JSON.parse(stored) : [];
  }
  
  // If no tableType, read from all table-specific keys and combine
  const allSearches: SavedSearch[] = [];
  const keys = Object.keys(localStorage);
  keys.forEach(key => {
    if (key.startsWith('glen_raven_saved_searches_mock_')) {
      const stored = localStorage.getItem(key);
      if (stored) {
        try {
          const searches = JSON.parse(stored);
          allSearches.push(...searches);
        } catch (e) {
          // Ignore invalid JSON
        }
      }
    }
  });
  
  return allSearches;
}

/**
 * Get a single saved search by ID
 */
export async function getSavedSearchById(id: string): Promise<SavedSearch> {
  // TODO: Uncomment when API is ready
  // const { data } = await apiClient.get<ApiResponse<SavedSearch>>(
  //   `/saved-searches/${id}`
  // );
  // return data.data;

  // Mock implementation - Remove when API is ready
  await new Promise(resolve => setTimeout(resolve, 200));
  
  // Search across all table-specific keys
  const keys = Object.keys(localStorage);
  for (const key of keys) {
    if (key.startsWith('glen_raven_saved_searches_mock_')) {
      const stored = localStorage.getItem(key);
      if (stored) {
        try {
          const searches: SavedSearch[] = JSON.parse(stored);
          const search = searches.find(s => s.id === id);
          if (search) {
            return search;
          }
        } catch (e) {
          // Ignore invalid JSON
        }
      }
    }
  }
  
  throw new Error('Saved search not found');
}

/**
 * Create a new saved search
 */
export async function createSavedSearch(
  dto: CreateSavedSearchDto
): Promise<SavedSearch> {
  // TODO: Uncomment when API is ready
  // const { data } = await apiClient.post<ApiResponse<SavedSearch>>(
  //   '/saved-searches',
  //   dto
  // );
  // return data.data;

  // Mock implementation - Remove when API is ready
  await new Promise(resolve => setTimeout(resolve, 400));
  
  const storageKey = getMockStorageKey(dto.tableType);
  const stored = localStorage.getItem(storageKey);
  const allSearches: SavedSearch[] = stored ? JSON.parse(stored) : [];
  
  // Check for duplicate name in same tableType
  const duplicate = allSearches.find(
    s => s.name.toLowerCase() === dto.name.toLowerCase()
  );
  if (duplicate) {
    throw new Error('A saved search with this name already exists');
  }
  
  const now = Date.now();
  const newSearch: SavedSearch = {
    id: `${now}-${Math.random().toString(36).substr(2, 9)}`,
    name: dto.name,
    tableType: dto.tableType,
    filters: dto.filters,
    search: dto.search,
    createdAt: now,
    updatedAt: now,
  };
  
  allSearches.push(newSearch);
  localStorage.setItem(storageKey, JSON.stringify(allSearches));
  
  return newSearch;
}

/**
 * Update an existing saved search
 */
export async function updateSavedSearch(
  id: string,
  dto: UpdateSavedSearchDto
): Promise<SavedSearch> {
  // TODO: Uncomment when API is ready
  // const { data } = await apiClient.put<ApiResponse<SavedSearch>>(
  //   `/saved-searches/${id}`,
  //   dto
  // );
  // return data.data;

  // Mock implementation - Remove when API is ready
  await new Promise(resolve => setTimeout(resolve, 350));
  
  // Find the search first to get its tableType
  const keys = Object.keys(localStorage);
  let existingSearch: SavedSearch | null = null;
  let storageKey: string | null = null;
  let allSearches: SavedSearch[] = [];
  let searchIndex = -1;
  
  for (const key of keys) {
    if (key.startsWith('glen_raven_saved_searches_mock_')) {
      const stored = localStorage.getItem(key);
      if (stored) {
        try {
          const searches: SavedSearch[] = JSON.parse(stored);
          const index = searches.findIndex(s => s.id === id);
          if (index !== -1) {
            existingSearch = searches[index];
            storageKey = key;
            allSearches = searches;
            searchIndex = index;
            break;
          }
        } catch (e) {
          // Ignore invalid JSON
        }
      }
    }
  }
  
  if (!existingSearch || !storageKey || searchIndex === -1) {
    throw new Error('Saved search not found');
  }
  
  // Check for duplicate name if name is being updated
  if (dto.name && dto.name.toLowerCase() !== existingSearch.name.toLowerCase()) {
    const duplicate = allSearches.find(
      s => s.id !== id && s.name.toLowerCase() === (dto.name ?? '').toLowerCase()
    );
    if (duplicate) {
      throw new Error('A saved search with this name already exists');
    }
  }
  
  const updatedSearch: SavedSearch = {
    ...existingSearch,
    ...(dto.name && { name: dto.name }),
    ...(dto.filters && { filters: dto.filters }),
    ...(dto.search !== undefined && { search: dto.search }),
    updatedAt: Date.now(),
  };
  
  allSearches[searchIndex] = updatedSearch;
  localStorage.setItem(storageKey, JSON.stringify(allSearches));
  
  return updatedSearch;
}

/**
 * Delete a saved search
 */
export async function deleteSavedSearch(id: string): Promise<void> {
  // TODO: Uncomment when API is ready
  // await apiClient.delete<void>(`/saved-searches/${id}`);

  // Mock implementation - Remove when API is ready
  await new Promise(resolve => setTimeout(resolve, 250));
  
  // Find the search first to get its tableType
  const keys = Object.keys(localStorage);
  let storageKey: string | null = null;
  let allSearches: SavedSearch[] = [];
  
  for (const key of keys) {
    if (key.startsWith('glen_raven_saved_searches_mock_')) {
      const stored = localStorage.getItem(key);
      if (stored) {
        try {
          const searches: SavedSearch[] = JSON.parse(stored);
          const found = searches.find(s => s.id === id);
          if (found) {
            storageKey = key;
            allSearches = searches;
            break;
          }
        } catch (e) {
          // Ignore invalid JSON
        }
      }
    }
  }
  
  if (!storageKey) {
    throw new Error('Saved search not found');
  }
  
  const filteredSearches = allSearches.filter(s => s.id !== id);
  localStorage.setItem(storageKey, JSON.stringify(filteredSearches));
}
