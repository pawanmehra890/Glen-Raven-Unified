import { useState, useEffect, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { QUERY_KEYS } from '../../constants';
import { searchOrderList } from '../../api/opensearch';
import type {
  OrderSearchFilterItem,
  OrderSearchSortItem,
} from '../../types/search-api';

const DEFAULT_DEBOUNCE_MS = 500;
const DEFAULT_MIN_CHARS = 3;

export interface UseOrderSearchParams {
  /** Plain search text (backend auto-detects order/phone/email/name). */
  text: string;
  /** Cursor from previous response last record (hit.sort). Omit for first page. */
  cursor?: (string | number)[] | null;
  limit?: number;
  minChars?: number;
  debounceMs?: number;
  /** If true, allow API call with empty text (e.g. tab list). Default false. */
  allowEmpty?: boolean;
  enabled?: boolean;
  /** Structured filters. When filters change, caller must reset cursor. */
  filters?: OrderSearchFilterItem[];
  /** Sort. When sort changes, caller must reset cursor. */
  sort?: OrderSearchSortItem[];
  returnFields?: readonly string[];
}

export const orderSearchKeys = {
  all: [QUERY_KEYS.OPENSEARCH_ORDER] as const,
  list: (
    text: string,
    cursor: (string | number)[] | null | undefined,
    limit: number,
    sortKey: string | undefined,
    filtersKey: string | undefined,
    returnFields?: readonly string[]
  ) =>
    [
      ...orderSearchKeys.all,
      text,
      cursor ?? 'first',
      limit,
      sortKey,
      filtersKey,
      returnFields ?? [],
    ] as const,
};

export function useOrderSearch({
  text,
  cursor = null,
  limit = 15,
  minChars = DEFAULT_MIN_CHARS,
  debounceMs = DEFAULT_DEBOUNCE_MS,
  allowEmpty = false,
  enabled = true,
  filters,
  sort,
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

  const queryKey = orderSearchKeys.list(
    debouncedText,
    cursor,
    limit,
    sort
      ? `${sort.map(s => s.field).join(',')}-${sort.map(s => s.direction).join(',')}`
      : undefined,
    filters ? JSON.stringify(filters) : undefined,
    returnFields
  );

  const query = useQuery({
    queryKey,
    queryFn: async () => {
      const payload = {
        query: { text: debouncedText.trim() },
        ...(filters && filters.length > 0 && { filters }),
        context: { includeClosedOrders: true },
        pagination: {
          limit,
          ...(cursor && cursor.length > 0 && { cursor }),
        },
        ...(sort && sort.length > 0 && { sort }),
        ...(returnFields &&
          returnFields.length > 0 && { returnFields: [...returnFields] }),
      };
      return searchOrderList(payload);
    },
    enabled: shouldRun,
    staleTime: 60 * 1000,
  });

  const items = query.data?.items ?? [];
  const nextCursor = query.data?.nextCursor;
  const total = query.data?.total;
  const hasMore = nextCursor != null && items.length === limit;

  return {
    ...query,
    items,
    total,
    nextCursor,
    hasMore: !!hasMore,
    debouncedText,
    meetsMinChars: debouncedText.trim().length >= minChars,
  };
}
