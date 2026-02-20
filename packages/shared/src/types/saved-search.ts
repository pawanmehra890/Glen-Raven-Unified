/**
 * Saved Search types for BFF API (GRBFFCreateSavedSearch)
 */

// ---------------------------------------------------------------------------
// SearchData types
// ---------------------------------------------------------------------------

/** Order search criteria (SearchWrapper/Order context) */
export interface OrderSearchCriteria {
  BuyerOrganizationCode?: string;
  BuyerOrganizationCodeQryType?: string;
  DocumentType?: string;
  DraftOrderFlag?: string;
  EnterpriseCode?: string;
  FromStatus?: string;
  HoldFlag?: string;
  OrderComplete?: string;
  OrderNo?: string;
  OrderNoQryType?: string;
  OrderPurpose?: string;
  PaymentStatus?: string;
  Radiobinding?: string;
  ReadFromHistory?: string;
  SellerOrganizationCode?: string;
  SellerOrganizationCodeQryType?: string;
  CustomerEMailID?: string;
  CustomerEMailIDQryType?: string;
  CustomerPhoneNo?: string;
  CustomerPhoneNoQryType?: string;
  StatusQryType?: string;
  ToStatus?: string;
  OrderDate?: string;
  ZipCode?: string;
  [key: string]: string | undefined;
}

/** Search info (pagination, view, etc.) */
export interface SearchInfo {
  AutoExec?: string;
  MaxRecords?: string;
  SearchViewID?: string;
}

/** SearchWrapper JSON for Order context */
export interface OrderSearchDataJson {
  Order: OrderSearchCriteria;
  SearchInfo: SearchInfo;
}

/** OrderLine search criteria (for order-lines context) */
export interface OrderLineSearchCriteria {
  OrderHeaderKey?: string;
  OrderLineKey?: string;
  [key: string]: string | undefined;
}

/** SearchWrapper JSON for OrderLine context */
export interface OrderLineSearchDataJson {
  OrderLine?: OrderLineSearchCriteria;
  SearchInfo: SearchInfo;
}

/** Customer search criteria */
export interface CustomerSearchCriteria {
  BuyerOrganizationCode?: string;
  CustomerID?: string;
  CustomerIDQryType?: string;
  EmailID?: string;
  [key: string]: string | undefined;
}

/** SearchWrapper JSON for Customer context */
export interface CustomerSearchDataJson {
  Customer?: CustomerSearchCriteria;
  SearchInfo: SearchInfo;
}

/** Search data by context (Order, OrderLine, or Customer) */
export type SearchData =
  | OrderSearchDataJson
  | OrderLineSearchDataJson
  | CustomerSearchDataJson;

// ---------------------------------------------------------------------------
// Create Saved Search
// ---------------------------------------------------------------------------

/** Create saved search payload (used internally; can be JSON or XML string for SearchData) */
export interface CreateSavedSearchPayload {
  loginId: string;
  searchName: string;
  searchContext: string;
  searchData: SearchData;
  ignoreOrdering?: string;
  searchViewId?: string;
}

/** Flat body for POST /BFF/landingpage/savedsearches/create (order list screen) */
export interface CreateSavedSearchFlatRequest {
  IgnoreOrdering?: string;
  Loginid: string;
  SearchContext: string;
  /** XML string for order context */
  SearchData: string;
  SearchName: string;
  SearchViewId?: string;
  token: string;
}

/** Create saved search response */
export interface CreateSavedSearchResponse {
  savedSearchKey: string;
  searchName: string;
  searchContext: string;
  searchData: SearchData;
  loginId: string;
}

// ---------------------------------------------------------------------------
// BFF API types
// ---------------------------------------------------------------------------

export interface BffCreateSavedSearchInput {
  IgnoreOrdering?: string;
  Loginid: string;
  SearchContext: string;
  SearchData: SearchData;
  SearchName: string;
  SearchViewId?: string;
}

export interface BffCreateSavedSearchOutput {
  SearchData: SearchData;
  Loginid: string;
  SearchName: string;
  SavedSearchKey: string;
  SearchContext: string;
}

// ---------------------------------------------------------------------------
// Get Saved Search List (GRBFFGetSavedSearchList)
// ---------------------------------------------------------------------------

/** Single saved search item in list response */
export interface BffSavedSearchListItem {
  SearchData: SearchData | string;
  Loginid: string;
  SearchName: string;
  SavedSearchKey: string;
  SearchContext: string;
  SearchViewId?: string;
}

/** Get list request payload */
export interface GetSavedSearchListPayload {
  loginId: string;
}

/** Get list response - maps to app SavedSearch[] */
export interface GetSavedSearchListResponse {
  savedSearches: BffSavedSearchListItem[];
}

// ---------------------------------------------------------------------------
// Modify Saved Search (GRBFFModifySavedSearch)
// ---------------------------------------------------------------------------

/** Modify saved search payload */
export interface ModifySavedSearchPayload {
  savedSearchKey: string;
  loginId: string;
  searchName: string;
  newSearchName?: string;
  searchContext: string;
  searchData: SearchData;
  applicationCode?: string;
  searchViewId?: string;
}

/** Modify response (empty Output) */
export interface ModifySavedSearchResponse {
  // API returns empty Output
}

// ---------------------------------------------------------------------------
// Landing Page Saved Search API (different from BFF)
// ---------------------------------------------------------------------------

/** Request payload for landing page saved search list (loginid/token from auth store when available) */
export interface LandingPageSavedSearchListRequest {
  Loginid?: string;
  token?: string;
}

/** Single saved search item in landing page response */
export interface LandingPageSavedSearchItem {
  SearchData: string; // XML string
  Loginid: string;
  SearchName: string;
  SavedSearchKey: string;
  SearchContext: string; // "customer" | "order"
  SearchViewId: string;
}

/** Landing page saved search list response */
export interface LandingPageSavedSearchListResponse {
  API: {
    Output: {
      SavedSearchList: {
        SavedSearch: LandingPageSavedSearchItem[];
      };
    };
    Name: string;
  };
}
