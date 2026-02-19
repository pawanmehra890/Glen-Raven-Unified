import { apiClient } from './axios.config';
import { API_ENDPOINTS } from '../constants';
import { useAuthStore } from '../stores/auth.store';
import type {
  AlertExceptionItem,
  GetAlertsExceptionResponse,
  GetAlertsExceptionInput,
  AlertsExceptionInboxItem,
  AlertsAndExceptionRequest,
} from '../types/dashboard-cards';

export type { AlertExceptionItem };

/**
 * Response from BFF can have API as single object (Postman sample) or array.
 * Normalize to a single Output so we can read InboxList.
 */
function getInboxListFromResponse(
  data: GetAlertsExceptionResponse
): GetAlertsExceptionResponse['API']['Output']['InboxList'] | null {
  const api = (data as any).API;
  if (!api) return null;
  const single = Array.isArray(api) ? api[0] : api;
  return single?.Output?.InboxList ?? null;
}

/**
 * Fetch alerts and exceptions from BFF landing page API.
 * POST /BFF/landingpage/alertsandexception with FlowName GRBFFGetExceptionList.
 * Sends loginid and token from auth store when available.
 */
export async function getAlertsAndExceptions(options?: {
  maximumRecords?: number;
}): Promise<{
  items: AlertExceptionItem[];
  totalRecords: number;
  lastInboxKey: string;
}> {
  const maximumRecords = options?.maximumRecords ?? 5;
  const input: GetAlertsExceptionInput = {
    MaximumRecords: String(maximumRecords),
    OrderHeaderKey: '',
    OrderHeaderKeyQryType: 'NOTNULL',
  };

  const { loginId, userToken } = useAuthStore.getState();
  const body: AlertsAndExceptionRequest = {
    API: [
      {
        FlowName: 'GRBFFGetExceptionList',
        Input: { Inbox: input },
      },
    ],
    ...(loginId != null && loginId !== '' && { loginid: loginId }),
    ...(userToken != null && userToken !== '' && { token: userToken }),
  };

  const { data } = await apiClient.post<GetAlertsExceptionResponse>(
    API_ENDPOINTS.LANDING_PAGE.ALERTS_AND_EXCEPTION,
    body
  );

  const inboxList = getInboxListFromResponse(data);
  const rawItems: AlertsExceptionInboxItem[] = inboxList?.Inbox ?? [];

  const items: AlertExceptionItem[] = rawItems.map(item => ({
    orderNo: item.OrderNo ?? item.Order?.OrderNo ?? '',
    orderHeaderKey: item.OrderHeaderKey ?? '',
    exceptionType: item.ExceptionType ?? '',
    createdAt: item.CreatedAt ?? item.CreatedDate ?? undefined,
  }));

  return {
    items,
    totalRecords: parseInt(inboxList?.TotalNumberOfRecords ?? '0', 10),
    lastInboxKey: inboxList?.LastInboxKey ?? '',
  };
}
