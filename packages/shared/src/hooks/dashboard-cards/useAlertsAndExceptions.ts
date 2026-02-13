import { useQuery } from '@tanstack/react-query';
import {
  getAlertsAndExceptions,
  type AlertExceptionItem,
} from '../../api/dashboard-cards';
import { QUERY_KEYS } from '../../constants';

export const alertsAndExceptionsKeys = {
  all: [QUERY_KEYS.ALERTS_AND_EXCEPTIONS] as const,
  list: (maxRecords?: number) =>
    [...alertsAndExceptionsKeys.all, 'list', maxRecords] as const,
};

/**
 * Hook to fetch alerts and exceptions for the landing page card.
 */
export function useAlertsAndExceptions(maximumRecords = 10) {
  return useQuery({
    queryKey: alertsAndExceptionsKeys.list(maximumRecords),
    queryFn: () =>
      getAlertsAndExceptions({ maximumRecords }),
    staleTime: 2 * 60 * 1000, // 2 minutes
  });
}

export type { AlertExceptionItem };
