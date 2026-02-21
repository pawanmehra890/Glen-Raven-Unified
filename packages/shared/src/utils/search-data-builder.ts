/**
 * Build SearchData from FilterValues (for order context)
 */
import type {
  OrderSearchDataJson,
  OrderSearchCriteria,
  SearchData,
} from '../types/saved-search';
import type { FilterValues } from '../types/filters';

/** Map filter keys to Order search criteria attributes */
const ORDER_FILTER_TO_ATTR: Record<string, string> = {
  orderId: 'OrderNo',
  customerId: 'BuyerOrganizationCode',
  customerName: 'BuyerOrganizationCode',
  customerEmail: 'CustomerEMailID',
  email: 'CustomerEMailID',
  customerPhone: 'CustomerPhoneNo',
  phone: 'CustomerPhoneNo',
  postalCode: 'ZipCode',
  status: 'FromStatus',
  orderDate: 'OrderDate',
};

/** Reverse: Order attr -> filter key */
const ORDER_ATTR_TO_FILTER: Record<string, string> = Object.fromEntries(
  Object.entries(ORDER_FILTER_TO_ATTR).map(([k, v]) => [v, k])
);

export function buildOrderSearchDataFromFilters(
  filters: FilterValues,
  searchViewId = 'TVYOMS010',
  maxRecords = '200'
): OrderSearchDataJson {
  const order: OrderSearchCriteria = {
    EnterpriseCode: 'TV',
    BuyerOrganizationCode: '',
    BuyerOrganizationCodeQryType: '',
    DocumentType: '',
    DraftOrderFlag: '',
    FromStatus: '',
    HoldFlag: ' ',
    OrderComplete: ' ',
    OrderNo: '',
    OrderNoQryType: '',
    OrderPurpose: ' ',
    PaymentStatus: '',
    Radiobinding: '',
    ReadFromHistory: '',
    SellerOrganizationCode: '',
    SellerOrganizationCodeQryType: '',
    CustomerEMailID: '',
    CustomerEMailIDQryType: '',
    StatusQryType: '',
    CustomerPhoneNo: '',
    CustomerPhoneNoQryType: '',
    ToStatus: '',
  };

  for (const [key, value] of Object.entries(filters)) {
    if (
      value === undefined ||
      value === '' ||
      (Array.isArray(value) && value.length === 0)
    )
      continue;
    const attr = ORDER_FILTER_TO_ATTR[key] ?? key;
    order[attr as keyof OrderSearchCriteria] = Array.isArray(value)
      ? (value[0] ?? '')
      : String(value);
  }

  return {
    Order: order,
    SearchInfo: {
      AutoExec: 'false',
      MaxRecords: String(maxRecords),
      SearchViewID: searchViewId,
    },
  };
}

/** Order element attribute names in the same order as typical API XML */
const ORDER_XML_ATTRS = [
  'BuyerOrganizationCode',
  'BuyerOrganizationCodeQryType',
  'DocumentType',
  'DraftOrderFlag',
  'EnterpriseCode',
  'FromStatus',
  'HoldFlag',
  'OrderComplete',
  'OrderNo',
  'OrderNoQryType',
  'OrderPurpose',
  'PaymentStatus',
  'Radiobinding',
  'ReadFromHistory',
  'SellerOrganizationCode',
  'SellerOrganizationCodeQryType',
  'CustomerEMailID',
  'CustomerEMailIDQryType',
  'StatusQryType',
  'CustomerPhoneNo',
  'CustomerPhoneNoQryType',
  'ToStatus',
] as const;

function escapeXmlAttr(value: string | undefined): string {
  if (value == null) return '';
  const s = String(value);
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

/**
 * Serialize OrderSearchDataJson to the XML string format expected by
 * /BFF/landingpage/savedsearches/create (order list screen).
 */
export function orderSearchDataToXml(data: OrderSearchDataJson): string {
  const order = data.Order as Record<string, string | undefined>;
  const parts: string[] = [];
  for (const attr of ORDER_XML_ATTRS) {
    const val = order[attr];
    parts.push(`${attr}="${escapeXmlAttr(val ?? '')}"`);
  }
  const orderAttrs = parts.join('\n        ');
  const info = data.SearchInfo;
  const searchInfo = `AutoExec="${escapeXmlAttr(info?.AutoExec ?? 'false')}" MaxRecords="${escapeXmlAttr(info?.MaxRecords ?? '200')}" SearchViewID="${escapeXmlAttr(info?.SearchViewID ?? 'TVYOMS010')}"`;
  return `<SearchWrapper>\n    <Order ${orderAttrs}\n        />\n    <SearchInfo ${searchInfo}/>\n</SearchWrapper>\n`;
}

/**
 * Parse XML Order attributes from SearchData string.
 * Returns record of attr name -> value.
 */
function parseOrderAttrsFromXml(xml: string): Record<string, string> {
  const orderMatch = xml.match(/<Order\s+([^/>]+)/);
  if (!orderMatch) return {};
  const attrs: Record<string, string> = {};
  const attrRegex = /(\w+)=["']([^"']*)["']/g;
  let m;
  while ((m = attrRegex.exec(orderMatch[1])) !== null) {
    attrs[m[1]] = m[2];
  }
  return attrs;
}

/**
 * Extract FilterValues from SearchData (for Order context).
 * Handles SearchData as object, JSON string, or XML string.
 */
export function searchDataToFilters(
  searchData: SearchData | string
): FilterValues {
  if (typeof searchData === 'string') {
    const trimmed = searchData.trim();
    if (trimmed.startsWith('{')) {
      try {
        const data = JSON.parse(searchData) as SearchData;
        return searchDataToFilters(data);
      } catch {
        return {};
      }
    }
    if (trimmed.includes('<Order')) {
      const order = parseOrderAttrsFromXml(searchData);
      const filters: FilterValues = {};
      for (const [attr, value] of Object.entries(order)) {
        if (value == null || value === '' || value === ' ') continue;
        const filterKey = ORDER_ATTR_TO_FILTER[attr] ?? attr;
        filters[filterKey] = value;
      }
      return filters;
    }
    return {};
  }

  if (!('Order' in searchData) || !searchData.Order) return {};
  const order = searchData.Order as Record<string, string | undefined>;
  const filters: FilterValues = {};

  for (const [attr, value] of Object.entries(order)) {
    if (value == null || value === '' || value === ' ') continue;
    const filterKey = ORDER_ATTR_TO_FILTER[attr] ?? attr;
    filters[filterKey] = value;
  }
  return filters;
}
