import { apiClient } from './axios.config';
import { API_ENDPOINTS } from '../constants';
import type {
  CustomerSearchApiPayload,
  OrderSearchApiPayload,
  CustomerSearchResponse,
  CustomerSearchHitSource,
  OrderSearchResponse,
  OrderSearchHitSource,
} from '../types/search-api';

/** Fields for dashboard customer search card (company, contact, email, phone, address lines 1–3) */
export const CUSTOMER_CARD_FIELDS = [
  'personInfo.personInfoKey',
  'personInfo.fullName',
  'personInfo.email',
  'personInfo.dayPhone',
  'personInfo.mobilePhone',
  'personInfo.company',
  'personInfo.addressLine1',
  'personInfo.addressLine2',
  'personInfo.addressLine3',
] as const;

/** Fields for customers table (Customer ID, Organization, Phone, Email, Address) */
export const CUSTOMER_TABLE_FIELDS = [
  'personInfo.personInfoKey',
  'personInfo.fullName',
  'personInfo.company',
  'personInfo.email',
  'personInfo.dayPhone',
  'personInfo.mobilePhone',
  'personInfo.addressLine1',
] as const;

/** returnFields for dashboard order search card */
export const ORDER_CARD_FIELDS = [
  'orderNo',
  'orderHeaderKey',
  'orderDate',
  'orderType',
  'billToName',
  'billToEmail',
  'billToPhone',
  'sellerOrganizationCode',
  'billToCity',
  'billToState',
  'shipToCity',
  'shipToState',
] as const;

/** returnFields for orders table */
export const ORDER_TABLE_FIELDS = [
  'orderNo',
  'orderHeaderKey',
  'orderDate',
  'orderType',
  'status',
  'billToName',
  'billToEmail',
  'billToPhone',
  'sellerOrganizationCode',
  'billToCity',
  'billToState',
  'shipToCity',
  'shipToState',
  'indexedAt',
] as const;

/** Map UI column / sortBy key to order search sort field (API) */
export const ORDER_SORT_FIELD_MAP: Record<string, string> = {
  'Order ID': 'orderNo',
  orderId: 'orderNo',
  'Customer Name': 'billToName',
  customerName: 'billToName',
  'Ship To Name': 'shipToName',
  shipToName: 'shipToName',
  City: 'shipToCity',
  city: 'shipToCity',
  Organization: 'sellerOrganizationCode',
  organization: 'sellerOrganizationCode',
  'Order Date': 'indexedAt',
  orderDate: 'indexedAt',
};

/**
 * POST /BFF/OPENSEARCH/CUSTOMER
 * Sends flat body (search, filters, pagination, fields). Returns typed Customer OpenSearch response.
 */
export async function searchCustomer(
  payload: CustomerSearchApiPayload
): Promise<CustomerSearchResponse> {
  const { data } = await apiClient.post<CustomerSearchResponse>(
    API_ENDPOINTS.OPENSEARCH.CUSTOMER,
    payload
  );
  return (
    data ?? {
      took: 0,
      timed_out: false,
      _shards: { total: 0, successful: 0, skipped: 0, failed: 0 },
      hits: { total: { value: 0, relation: 'eq' }, max_score: null, hits: [] },
    }
  );
}

/**
 * POST /BFF/OPENSEARCH/ORDER
 * Sends flat body (query, filters, context, pagination, sort, returnFields). No requestId, channel, searchType.
 */
export async function searchOrder(
  payload: OrderSearchApiPayload
): Promise<OrderSearchResponse> {
  const { data } = await apiClient.post<OrderSearchResponse>(
    API_ENDPOINTS.OPENSEARCH.ORDER,
    payload
  );
  return (
    data ?? {
      took: 0,
      timed_out: false,
      _shards: { total: 0, successful: 0, skipped: 0, failed: 0 },
      hits: {
        total: { value: 0, relation: 'eq' },
        max_score: null,
        hits: [],
      },
    }
  );
}

/**
 * Fetch order search results (cursor-based). Returns items and nextCursor from last hit's sort.
 * UI must store and resend cursor for Next; reset cursor when search/filter/sort/refresh changes.
 */
export async function searchOrderList(payload: OrderSearchApiPayload): Promise<{
  items: OrderSearchHitSource[];
  total: number;
  /** Cursor from last record (hit.sort) for next page. Undefined if no more or empty. */
  nextCursor: (string | number)[] | undefined;
}> {
  const response = await searchOrder(payload);
  const hits = response.hits?.hits ?? [];
  const items: OrderSearchHitSource[] = hits.map(hit => hit._source);
  const total = response.hits?.total?.value ?? items.length;
  const lastHit = hits[hits.length - 1];
  const nextCursor =
    lastHit?.sort && Array.isArray(lastHit.sort)
      ? [...lastHit.sort]
      : undefined;
  return { items, total, nextCursor };
}

/**
 * Fetch customer search results and return typed items (_source) and total.
 */
export async function searchCustomerList(
  payload: CustomerSearchApiPayload
): Promise<{ items: CustomerSearchHitSource[]; total: number }> {
  const response = await searchCustomer(payload);
  const items: CustomerSearchHitSource[] = response.hits.hits.map(
    hit => hit._source
  );
  const total = response.hits.total?.value ?? items.length;
  return { items, total };
}
