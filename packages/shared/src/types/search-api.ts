/**
 * Unified types for Call Center search APIs (Customer and Order).
 * Shared: requestId, channel, searchType, pagination.
 */

/** Channel for the request */
export type SearchChannel = 'CALL_CENTER';

/** Supported search types */
export type SearchType = 'CUSTOMER' | 'ORDER';

/** Pagination: offset/limit (CUSTOMER) */
export interface PaginationOffsetLimit {
  offset: number;
  limit: number;
}

/** Pagination: from/size (ORDER) – legacy offset-based */
export interface PaginationFromSize {
  from: number;
  size: number;
}

/** Cursor-based pagination for order search (stateless server). No page/offset. */
export interface OrderSearchPaginationCursor {
  limit: number;
  /** Cursor from last record's sort array of previous response. Omit for first page. */
  cursor?: (string | number)[];
}

/** Filter item for order search: field, operator, value */
export interface OrderSearchFilterItem {
  field: string;
  op: 'eq' | 'neq' | 'in';
  value: string | string[];
}

/** Sort item for order search: field + direction (backend format) */
export interface OrderSearchSortItem {
  field: string;
  direction: 'asc' | 'desc';
}

export type Pagination = PaginationOffsetLimit | PaginationFromSize;

/** Normalized pagination for default request */
export interface DefaultPagination {
  offset: number;
  limit: number;
}

// ---------- Common base ----------

export interface SearchRequestBase {
  requestId: string;
  channel: SearchChannel;
  searchType: SearchType;
  pagination: Pagination;
}

// ---------- Type-specific request bodies ----------

/** Body sent to POST /BFF/OPENSEARCH/CUSTOMER (no requestId, channel, searchType) */
export interface CustomerSearchApiPayload {
  search: string;
  filters?: unknown[];
  pagination: PaginationOffsetLimit;
  fields?: string[];
}

export interface CustomerSearchRequest extends SearchRequestBase {
  searchType: 'CUSTOMER';
  search: string;
  filters?: unknown[];
  pagination: PaginationOffsetLimit;
  fields?: string[];
}

export interface OrderSearchQuery {
  /** Plain text; backend auto-detects order/phone/email/name. No UI detection. */
  text?: string;
  orderNo?: string;
  [key: string]: unknown;
}

/** Body sent to POST /BFF/OPENSEARCH/ORDER – cursor-based (query.text, pagination.limit/cursor, sort, filters) */
export interface OrderSearchApiPayload {
  query: OrderSearchQuery;
  /** Structured filters: [{ field, op: 'eq'|'neq'|'in', value }] */
  filters?: OrderSearchFilterItem[];
  context?: { includeClosedOrders?: boolean };
  pagination: OrderSearchPaginationCursor;
  /** Sort: [{ field, direction: 'asc'|'desc' }]. When sort changes, cursor must be cleared. */
  sort?: OrderSearchSortItem[];
  returnFields?: string[];
}

export interface OrderSearchRequest extends SearchRequestBase {
  searchType: 'ORDER';
  query: OrderSearchQuery;
  filters?: Record<string, string>;
  context?: { includeClosedOrders?: boolean };
  pagination: PaginationFromSize;
  sort?: Array<{ field: string; order: 'asc' | 'desc' }>;
  returnFields?: string[];
}

export type SearchRequest = CustomerSearchRequest | OrderSearchRequest;

// ---------- Default request shape ----------

export interface DefaultSearchRequest {
  requestId: string;
  channel: SearchChannel;
  searchType: SearchType;
  text: string;
  pagination: DefaultPagination;
  filters?: Record<string, unknown> | unknown[];
  fields?: string[];
  context?: Record<string, unknown>;
  sort?: Array<{ field: string; order: 'asc' | 'desc' }>;
}

// ---------- Builders ----------

const DEFAULT_CHANNEL: SearchChannel = 'CALL_CENTER';

export function toCustomerSearchRequest(
  req: DefaultSearchRequest,
  overrides: Partial<CustomerSearchRequest> = {}
): CustomerSearchRequest {
  if (req.searchType !== 'CUSTOMER') {
    throw new Error('searchType must be CUSTOMER');
  }
  return {
    requestId: req.requestId,
    channel: req.channel ?? DEFAULT_CHANNEL,
    searchType: 'CUSTOMER',
    search: req.text,
    filters: Array.isArray(req.filters) ? req.filters : [],
    pagination: { offset: req.pagination.offset, limit: req.pagination.limit },
    ...(req.fields && { fields: req.fields }),
    ...overrides,
  };
}

export function toOrderSearchRequest(
  req: DefaultSearchRequest,
  overrides: Partial<OrderSearchRequest> = {}
): OrderSearchRequest {
  if (req.searchType !== 'ORDER') {
    throw new Error('searchType must be ORDER');
  }
  return {
    requestId: req.requestId,
    channel: req.channel ?? DEFAULT_CHANNEL,
    searchType: 'ORDER',
    query: { orderNo: req.text },
    filters: req.filters as Record<string, string> | undefined,
    context: req.context,
    pagination: {
      from: req.pagination.offset,
      size: req.pagination.limit,
    },
    ...(req.sort && { sort: req.sort }),
    ...(req.fields && { returnFields: req.fields }),
    ...overrides,
  };
}

/** Build the flat body for POST /BFF/OPENSEARCH/ORDER (query, filters, context, pagination, sort, returnFields only). */
export function toOrderSearchApiPayload(
  request: OrderSearchRequest
): OrderSearchApiPayload {
  const pagination: OrderSearchPaginationCursor = {
    limit: request.pagination.size,
  };
  return {
    query: request.query,
    ...(request.filters &&
      Object.keys(request.filters).length > 0 && {
        filters: request.filters,
      }),
    ...(request.context && { context: request.context }),
    pagination,
    ...(request.sort && request.sort.length > 0 && { sort: request.sort }),
    ...(request.returnFields &&
      request.returnFields.length > 0 && {
        returnFields: request.returnFields,
      }),
  };
}

export function buildSearchRequest(req: DefaultSearchRequest): SearchRequest {
  switch (req.searchType) {
    case 'CUSTOMER':
      return toCustomerSearchRequest(req);
    case 'ORDER':
      return toOrderSearchRequest(req);
    default:
      throw new Error(
        `Unknown searchType: ${(req as DefaultSearchRequest).searchType}`
      );
  }
}

// ---------- Customer OpenSearch response (Elasticsearch-like) ----------

/** personInfo as returned in Customer search _source */
export interface CustomerPersonInfo {
  personInfoKey: string;
  firstName?: string;
  lastName?: string;
  fullName?: string;
  email?: string;
  dayPhone?: string;
  mobilePhone?: string | null;
  eveningPhone?: string | null;
  company?: string;
  addressLine1?: string;
  addressLine2?: string | null;
  addressLine3?: string | null;
  city?: string;
  state?: string;
  postalCode?: string;
  country?: string;
}

/** Flat customer _source (API may return this instead of personInfo shape) */
export interface CustomerSearchHitSourceFlat {
  customerKey?: string;
  customerId?: string;
  customerType?: string;
  organizationCode?: string;
  status?: string;
  createdTimestamp?: number;
  modifiedTimestamp?: number;
  cdcOperation?: string;
  cdcTimestamp?: number;
  indexedAt?: number;
  searchableText?: string;
}

/** Single hit _source from Customer OpenSearch (legacy personInfo or flat) */
export interface CustomerSearchHitSourceLegacy {
  personInfo: CustomerPersonInfo;
  searchableText?: string;
  modifiedTimestamp?: number;
  createdTimestamp?: number;
  cdcOperation?: string;
  indexedAt?: number;
}

/** Union: API can return personInfo-based or flat _source */
export type CustomerSearchHitSource =
  | CustomerSearchHitSourceLegacy
  | CustomerSearchHitSourceFlat;

/** Single hit in hits.hits[] */
export interface CustomerSearchHit {
  _index: string;
  _id: string;
  _score: number | null;
  _source: CustomerSearchHitSource;
  sort?: (number | string)[];
}

/** Full Customer OpenSearch API response */
export interface CustomerSearchResponse {
  took: number;
  timed_out: boolean;
  _shards: {
    total: number;
    successful: number;
    skipped: number;
    failed: number;
  };
  hits: {
    total: { value: number; relation: string };
    max_score: number | null;
    hits: CustomerSearchHit[];
  };
}

// ---------- Order OpenSearch response ----------

/** Nested billTo/shipTo person info in order _source */
export interface OrderPersonInfo {
  personInfoKey?: string;
  firstName?: string;
  lastName?: string;
  fullName?: string;
  emailId?: string;
  dayPhone?: string;
  eveningPhone?: string | null;
  mobilePhone?: string | null;
  company?: string;
  addressLine1?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  country?: string;
}

/** Order hit _source from Order OpenSearch (hits.hits[]._source). Supports flat fields and/or nested billTo/shipTo. */
export interface OrderSearchHitSource {
  orderHeaderKey?: string;
  orderNo?: string;
  orderNumber?: string;
  enterpriseKey?: string;
  documentType?: string;
  /** Order date (string epoch ms or microseconds, or ISO string) */
  orderDate?: string | number;
  reqDeliveryDate?: string | null;
  orderType?: string;
  totalAmount?: number | null;
  currency?: string;
  paymentStatus?: string;
  status?: string | null;
  sellerOrganizationCode?: string;
  buyerOrganizationCode?: string;
  billToKey?: string;
  billToId?: string | null;
  shipToKey?: string;
  billToName?: string;
  billToEmail?: string;
  billToPhone?: string;
  billToCity?: string;
  billToState?: string;
  billToCompany?: string;
  shipToName?: string;
  shipToEmail?: string;
  shipToPhone?: string;
  shipToCity?: string;
  shipToState?: string;
  shipToCompany?: string;
  /** Nested bill-to (API may return this instead of flat billToName etc.) */
  billTo?: OrderPersonInfo;
  /** Nested ship-to */
  shipTo?: OrderPersonInfo;
  customer?: { customerId?: string | null };
  customerFirstName?: string;
  customerLastName?: string;
  customerEmailId?: string;
  customerPhoneNo?: string;
  indexedAt?: number;
  searchableText?: string;
  [key: string]: unknown;
}

/** Single order hit in hits.hits[] */
export interface OrderSearchHit {
  _index: string;
  _id: string;
  _score: number | null;
  _source: OrderSearchHitSource;
  sort?: (number | string)[];
}

/** Full Order OpenSearch API response */
export interface OrderSearchResponse {
  took: number;
  timed_out: boolean;
  _shards: {
    total: number;
    successful: number;
    skipped: number;
    failed: number;
  };
  hits: {
    total: { value: number; relation: string };
    max_score: number | null;
    hits: OrderSearchHit[];
  };
}
