import { apiClient } from './axios.config';
import { API_ENDPOINTS } from '../constants';
import type {
  AlertExceptionItem,
  GetAlertsExceptionResponse,
  GetAlertsExceptionInput,
  AlertsExceptionInboxItem,
} from '../types/dashboard-cards';
import { MOCK_ALERTS_AND_EXCEPTIONS } from '../mocks/dashboard-cards-data';

export type { AlertExceptionItem };

/** Use mock data when true; BFF API when false */
const USE_MOCK_DASHBOARD_CARDS = true;

/**
 * Fetch alerts and exceptions from BFF landing page API.
 * Uses mock data when USE_MOCK_DASHBOARD_CARDS is true.
 */
export async function getAlertsAndExceptions(options?: {
  maximumRecords?: number;
}): Promise<{
  items: AlertExceptionItem[];
  totalRecords: number;
  lastInboxKey: string;
}> {
  if (USE_MOCK_DASHBOARD_CARDS) {
    await new Promise(resolve => setTimeout(resolve, 300));
    const max = options?.maximumRecords ?? 10;
    const items = MOCK_ALERTS_AND_EXCEPTIONS.slice(0, max);
    return {
      items,
      totalRecords: MOCK_ALERTS_AND_EXCEPTIONS.length,
      lastInboxKey: 'mock-last-inbox-key',
    };
  }

  const input: GetAlertsExceptionInput = {
    MaximumRecords: String(options?.maximumRecords ?? 10),
    OrderHeaderKey: '',
    OrderHeaderKeyQryType: 'NOTNULL',
  };

  const { data } = await apiClient.post<GetAlertsExceptionResponse>(
    API_ENDPOINTS.LANDING_PAGE.ALERTS_AND_EXCEPTION,
    {
      API: [
        {
          FlowName: 'GRBFFGetExceptionList',
          Input: { Inbox: input },
        },
      ],
    }
  );

  const inboxList = data.API.Output.InboxList;
  const rawItems: AlertsExceptionInboxItem[] = inboxList?.Inbox ?? [];

  const items: AlertExceptionItem[] = rawItems.map(item => ({
    orderNo: item.OrderNo ?? item.Order?.OrderNo ?? '',
    orderHeaderKey: item.OrderHeaderKey ?? '',
    exceptionType: item.ExceptionType ?? '',
  }));

  return {
    items,
    totalRecords: parseInt(inboxList?.TotalNumberOfRecords ?? '0', 10),
    lastInboxKey: inboxList?.LastInboxKey ?? '',
  };
}
