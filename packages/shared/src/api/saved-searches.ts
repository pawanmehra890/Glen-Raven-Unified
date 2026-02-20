import { apiClient } from './axios.config';
import { useAuthStore } from '../stores/auth.store';
import type {
  SavedSearch,
  FilterValues,
  CreateSavedSearchPayload,
  CreateSavedSearchResponse,
  CreateSavedSearchFlatRequest,
  BffCreateSavedSearchOutput,
  BffSavedSearchListItem,
  LandingPageSavedSearchListRequest,
  LandingPageSavedSearchListResponse,
  LandingPageSavedSearchItem,
} from '../types';
import type { OrderSearchDataJson } from '../types/saved-search';
import { API_ENDPOINTS } from '../constants';
import {
  buildOrderSearchDataFromFilters,
  searchDataToFilters,
  orderSearchDataToXml,
} from '../utils/search-data-builder';

// ---------------------------------------------------------------------------
// BFF Create Saved Search (order list – flat body with XML SearchData)
// ---------------------------------------------------------------------------

/** Response from /BFF/landingpage/savedsearches/create (wrapped or flat) */
interface BffCreateSavedSearchResponse {
  API: {
    Output: { SavedSearch: BffCreateSavedSearchOutput };
    Name: string;
  };
}

/**
 * Create saved search via BFF API (order list screen).
 * Sends flat body to match Postman: IgnoreOrdering, Loginid, SearchContext,
 * SearchData (XML string for order), SearchName, SearchViewId, token.
 * Uses apiClient (Authorization: Bearer + body token).
 */
export async function createSavedSearch(
  payload: CreateSavedSearchPayload
): Promise<CreateSavedSearchResponse> {
  const { userToken } = useAuthStore.getState();
  const token = userToken ?? '';

  const isOrderContext =
    payload.searchContext === 'order' || payload.searchContext === 'orders';
  const searchDataPayload =
    isOrderContext && 'Order' in payload.searchData
      ? orderSearchDataToXml(payload.searchData as OrderSearchDataJson)
      : typeof payload.searchData === 'string'
        ? payload.searchData
        : JSON.stringify(payload.searchData);

  const body: CreateSavedSearchFlatRequest = {
    IgnoreOrdering: payload.ignoreOrdering ?? 'Y',
    Loginid: payload.loginId,
    SearchContext:
      payload.searchContext === 'orders' ? 'order' : payload.searchContext,
    SearchData: searchDataPayload,
    SearchName: payload.searchName,
    SearchViewId: payload.searchViewId ?? '',
    token,
  };

  const { data } = await apiClient.post<
    | BffCreateSavedSearchResponse
    | {
        SavedSearchKey: string;
        SearchName: string;
        SearchContext: string;
        SearchData: string;
        Loginid: string;
      }
  >(API_ENDPOINTS.SAVED_SEARCHES.CREATE, body);

  const apiOut = (data as BffCreateSavedSearchResponse).API?.Output
    ?.SavedSearch;
  const output = apiOut ?? (data as any);

  return {
    savedSearchKey: output.SavedSearchKey,
    searchName: output.SearchName,
    searchContext: output.SearchContext,
    searchData: output.SearchData ?? payload.searchData,
    loginId: output.Loginid ?? payload.loginId,
  };
}

// ---------------------------------------------------------------------------
// BFF Get Saved Search List (GRBFFGetSavedSearchList)
// ---------------------------------------------------------------------------

interface BffGetSavedSearchListRequest {
  API: Array<{
    FlowName: 'GRBFFGetSavedSearchList';
    Input: { SavedSearch: { Loginid: string } };
  }>;
}

interface BffGetSavedSearchListResponse {
  API: {
    Output: {
      SavedSearchList: { SavedSearch: BffSavedSearchListItem[] };
    };
    Name: string;
  };
}

/**
 * Get saved search list from BFF API.
 */
export async function getSavedSearchList(
  loginId: string
): Promise<BffSavedSearchListItem[]> {
  const payload: BffGetSavedSearchListRequest = {
    API: [
      {
        FlowName: 'GRBFFGetSavedSearchList',
        Input: { SavedSearch: { Loginid: loginId } },
      },
    ],
  };

  const { data } = await apiClient.post<BffGetSavedSearchListResponse>(
    API_ENDPOINTS.SAVED_SEARCHES.GET_LIST,
    payload
  );

  const list = data.API.Output.SavedSearchList?.SavedSearch ?? [];
  return list;
}

// ---------------------------------------------------------------------------
// BFF Modify Saved Search (GRBFFModifySavedSearch)
// ---------------------------------------------------------------------------

interface BffModifySavedSearchResponse {
  API: { Output: Record<string, never>; Name: string };
}

/**
 * Modify saved search via BFF API.
 */
export async function modifySavedSearch(
  payload: import('../types/saved-search').ModifySavedSearchPayload
): Promise<void> {
  await apiClient.post<BffModifySavedSearchResponse>(
    API_ENDPOINTS.SAVED_SEARCHES.MODIFY,
    {
      API: [
        {
          FlowName: 'GRBFFModifySavedSearch',
          Input: {
            SavedSearch: {
              ApplicationCode: payload.applicationCode ?? '',
              Loginid: payload.loginId,
              NewSearchName: payload.newSearchName ?? '',
              SavedSearchKey: payload.savedSearchKey,
              SearchContext: payload.searchContext,
              SearchData: payload.searchData,
              SearchName: payload.searchName,
              SearchViewId: payload.searchViewId ?? '',
            },
          },
        },
      ],
    }
  );
}

/**
 * Build SearchData from filters (for order context).
 * Use with createSavedSearch when saving from filter form.
 */
export { buildOrderSearchDataFromFilters } from '../utils/search-data-builder';

// ---------------------------------------------------------------------------
// App-level DTOs and mock (legacy)
// ---------------------------------------------------------------------------

/** Legacy DTO - used by useSavedSearches when building BFF payload */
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

/** Use BFF API for create when true; mock when false */
const USE_BFF_CREATE = true;

/** Use BFF API for get list when true; mock when false */
const USE_BFF_GET_LIST = false;

/** Use BFF API for modify when true; mock when false */
const USE_BFF_MODIFY = false;

/**
 * Create saved search from filter form (CreateSavedSearchDto).
 * Uses BFF when loginId provided and USE_BFF_CREATE; otherwise mock.
 */
export async function createSavedSearchFromFilters(
  dto: CreateSavedSearchDto,
  loginId: string
): Promise<SavedSearch> {
  if (USE_BFF_CREATE && loginId) {
    const searchData = buildOrderSearchDataFromFilters(dto.filters);
    const res = await createSavedSearch({
      loginId,
      searchName: dto.name,
      searchContext: dto.tableType,
      searchData,
    });
    const now = Date.now();
    return {
      id: res.savedSearchKey,
      name: res.searchName,
      tableType: res.searchContext,
      filters: dto.filters,
      search: dto.search,
      createdAt: now,
      updatedAt: now,
    };
  }

  return createSavedSearchMock(dto);
}

// Mock storage key - Remove when API is ready
function getMockStorageKey(tableType?: string): string {
  if (tableType) {
    return `glen_raven_saved_searches_mock_${tableType}`;
  }
  return 'glen_raven_saved_searches_mock';
}

/**
 * Map BFF list item to app SavedSearch
 */
function bffItemToSavedSearch(item: BffSavedSearchListItem): SavedSearch {
  const now = Date.now();
  return {
    id: item.SavedSearchKey,
    name: item.SearchName,
    tableType: item.SearchContext,
    filters: searchDataToFilters(item.SearchData),
    createdAt: now,
    updatedAt: now,
  };
}

/**
 * Get all saved searches, optionally filtered by table type.
 * Uses BFF when loginId provided and USE_BFF_GET_LIST; otherwise mock.
 */
export async function getSavedSearches(
  tableType?: string,
  loginId?: string
): Promise<SavedSearch[]> {
  if (USE_BFF_GET_LIST && loginId) {
    const list = await getSavedSearchList(loginId);
    const searches = list.map(bffItemToSavedSearch);
    if (tableType) {
      return searches.filter(s => s.tableType === tableType);
    }
    return searches;
  }

  // Mock implementation
  await new Promise(resolve => setTimeout(resolve, 300));

  if (tableType) {
    const stored = localStorage.getItem(getMockStorageKey(tableType));
    return stored ? JSON.parse(stored) : [];
  }

  const allSearches: SavedSearch[] = [];
  const keys = Object.keys(localStorage);
  keys.forEach(key => {
    if (key.startsWith('glen_raven_saved_searches_mock_')) {
      const stored = localStorage.getItem(key);
      if (stored) {
        try {
          allSearches.push(...JSON.parse(stored));
        } catch {
          // ignore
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
 * Create a new saved search (mock - localStorage only).
 * Use createSavedSearchFromFilters for BFF API.
 */
async function createSavedSearchMock(
  dto: CreateSavedSearchDto
): Promise<SavedSearch> {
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
 * Update an existing saved search.
 * Uses BFF when loginId and tableType provided and USE_BFF_MODIFY; otherwise mock.
 */
export async function updateSavedSearch(
  id: string,
  dto: UpdateSavedSearchDto,
  options?: {
    loginId?: string;
    tableType?: string;
    currentName?: string;
    existingFilters?: FilterValues;
    existingSearch?: string;
  }
): Promise<SavedSearch> {
  if (USE_BFF_MODIFY && options?.loginId && options?.tableType) {
    const filters = dto.filters ?? options.existingFilters ?? {};
    const searchData = buildOrderSearchDataFromFilters(filters);
    const currentName = options.currentName ?? '';
    const newName = dto.name ?? currentName;

    await modifySavedSearch({
      savedSearchKey: id,
      loginId: options.loginId,
      searchName: currentName,
      newSearchName: dto.name !== undefined ? dto.name : '',
      searchContext: options.tableType,
      searchData,
    });

    const now = Date.now();
    return {
      id,
      name: newName,
      tableType: options.tableType,
      filters,
      search: dto.search ?? options.existingSearch,
      createdAt: now,
      updatedAt: now,
    };
  }

  // Mock implementation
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
  if (
    dto.name &&
    dto.name.toLowerCase() !== existingSearch.name.toLowerCase()
  ) {
    const duplicate = allSearches.find(
      s =>
        s.id !== id && s.name.toLowerCase() === (dto.name ?? '').toLowerCase()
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

// ---------------------------------------------------------------------------
// Landing Page Saved Search API (same pattern as getAlertsAndExceptions)
// ---------------------------------------------------------------------------

/**
 * Fetch saved search list from landing page API.
 * Matches Postman/curl contract:
 *   - URL: /grdev/BFF/landingpage/savedsearch/getlist
 *   - Header: Authorization: Bearer <env JWT> (added by apiClient)
 *   - Body: { "Loginid": "<from BFF login>", "token": "<UserToken from BFF login>" }
 * loginId and userToken come from auth store (set after BFF/LoginPage).
 */
export async function getLandingPageSavedSearchList(): Promise<
  LandingPageSavedSearchItem[]
> {
  const { loginId, userToken } = useAuthStore.getState();

  const body: LandingPageSavedSearchListRequest = {
    ...(loginId != null && loginId !== '' && { Loginid: loginId }),
    ...(userToken != null && userToken !== '' && { token: userToken }),
  };

  const { data } = await apiClient.post<LandingPageSavedSearchListResponse>(
    API_ENDPOINTS.LANDING_PAGE_SAVED_SEARCH.GET_LIST,
    body
  );

  const list = data.API?.Output?.SavedSearchList?.SavedSearch ?? [];
  return list;
}
