import { useState, useEffect, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { QUERY_KEYS } from '../../constants';
import { searchOrderList } from '../../api/opensearch';

const DEFAULT_DEBOUNCE_MS = 400;
const DEFAULT_MIN_CHARS = 3;

export interface UseOrderSearchParams {
  /** Current search text (e.g. from input) */
  text: string;
  offset?: number;
  limit?: number;
  /** Min characters before triggering API. Default 3. */
  minChars?: number;
  /** Debounce delay in ms. Default 400. */
  debounceMs?: number;
  /** If true, allow API call with empty text (e.g. for tab list). Default false. */
  allowEmpty?: boolean;
  enabled?: boolean;
  /** Filters sent to BFF (e.g. { organizationCode: 'GLENRAVEN' }) */
  filters?: Record<string, string>;
  /** returnFields for the ORDER OpenSearch API (e.g. ORDER_CARD_FIELDS, ORDER_TABLE_FIELDS) */
  returnFields?: readonly string[];
}

export const orderSearchKeys = {
  all: [QUERY_KEYS.OPENSEARCH_ORDER] as const,
  list: (
    text: string,
    offset: number,
    limit: number,
    returnFields?: readonly string[]
  ) =>
    [...orderSearchKeys.all, text, offset, limit, returnFields ?? []] as const,
};

export function useOrderSearch({
  text,
  offset = 0,
  limit = 10,
  minChars = DEFAULT_MIN_CHARS,
  debounceMs = DEFAULT_DEBOUNCE_MS,
  allowEmpty = false,
  enabled = true,
  filters,
  returnFields,
}: UseOrderSearchParams) {
  const [debouncedText, setDebouncedText] = useState(text);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedText(text);
    }, debounceMs);
    return () => clearTimeout(timer);
  }, [text, debounceMs]);

  const shouldRun = useMemo(() => {
    if (!enabled) return false;
    const len = debouncedText.trim().length;
    return allowEmpty ? true : len >= minChars;
  }, [enabled, debouncedText, minChars, allowEmpty]);

  const query = useQuery({
    queryKey: orderSearchKeys.list(debouncedText, offset, limit, returnFields),
    queryFn: async () => {
      const payload = {
        query: { orderNo: debouncedText.trim() },
        ...(filters && Object.keys(filters).length > 0 && { filters }),
        context: { includeClosedOrders: true },
        pagination: { from: offset, size: limit },
        sort: [{ field: 'indexedAt', order: 'desc' as const }],
        ...(returnFields &&
          returnFields.length > 0 && { returnFields: [...returnFields] }),
      };
      return searchOrderList(payload);
    },
    enabled: shouldRun,
    staleTime: 60 * 1000,
  });

  return {
    ...query,
    items: query.data?.items ?? [],
    total: query.data?.total,
    debouncedText,
    meetsMinChars: debouncedText.trim().length >= minChars,
  };
}
