import type { SavedSearch } from '../types';

const CACHE_KEY_PREFIX = 'glen_raven_saved_searches_cache';

function getCacheKey(tableType?: string): string {
  if (tableType) {
    return `${CACHE_KEY_PREFIX}_${tableType}`;
  }
  return CACHE_KEY_PREFIX;
}

/**
 * Sync searches to localStorage cache
 */
export function syncToLocalStorage(searches: SavedSearch[], tableType?: string): void {
  try {
    if (tableType) {
      // Store in table-specific key
      localStorage.setItem(getCacheKey(tableType), JSON.stringify(searches));
    } else {
      // Store all searches in their respective table-specific keys
      const searchesByTable: Record<string, SavedSearch[]> = {};
      searches.forEach(search => {
        if (!searchesByTable[search.tableType]) {
          searchesByTable[search.tableType] = [];
        }
        searchesByTable[search.tableType].push(search);
      });
      
      Object.entries(searchesByTable).forEach(([type, typeSearches]) => {
        localStorage.setItem(getCacheKey(type), JSON.stringify(typeSearches));
      });
    }
  } catch (error) {
    console.warn('Failed to sync saved searches to localStorage:', error);
  }
}

/**
 * Load searches from localStorage cache
 */
export function loadFromLocalStorage(tableType?: string): SavedSearch[] {
  try {
    if (tableType) {
      // Load from table-specific key
      const cached = localStorage.getItem(getCacheKey(tableType));
      if (cached) {
        return JSON.parse(cached) as SavedSearch[];
      }
    } else {
      // Load from all table-specific keys and combine
      const allSearches: SavedSearch[] = [];
      const keys = Object.keys(localStorage);
      keys.forEach(key => {
        if (key.startsWith(CACHE_KEY_PREFIX + '_')) {
          const cached = localStorage.getItem(key);
          if (cached) {
            try {
              const searches = JSON.parse(cached) as SavedSearch[];
              allSearches.push(...searches);
            } catch (e) {
              // Ignore invalid JSON
            }
          }
        }
      });
      return allSearches;
    }
  } catch (error) {
    console.warn('Failed to load saved searches from localStorage:', error);
  }
  return [];
}

/**
 * Clear localStorage cache
 */
export function clearLocalStorageCache(tableType?: string): void {
  try {
    if (tableType) {
      localStorage.removeItem(getCacheKey(tableType));
    } else {
      // Clear all table-specific cache keys
      const keys = Object.keys(localStorage);
      keys.forEach(key => {
        if (key.startsWith(CACHE_KEY_PREFIX + '_')) {
          localStorage.removeItem(key);
        }
      });
    }
  } catch (error) {
    console.warn('Failed to clear saved searches cache:', error);
  }
}

/**
 * Get cache key for a specific table type
 */
export function getCacheKeyForTableType(tableType: string): string {
  return getCacheKey(tableType);
}
