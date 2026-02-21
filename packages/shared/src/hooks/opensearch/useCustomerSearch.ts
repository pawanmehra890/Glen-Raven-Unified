import { useState, useEffect, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { QUERY_KEYS } from '../../constants';
import { searchCustomerList } from '../../api/opensearch';

const DEFAULT_DEBOUNCE_MS = 400;
const DEFAULT_MIN_CHARS = 3;

export interface UseCustomerSearchParams {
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
  /** Fields to request from the API (e.g. personInfo.fullName, personInfo.company). Caller should pass only what the UI needs. */
  fields?: readonly string[];
}

export const customerSearchKeys = {
  all: [QUERY_KEYS.OPENSEARCH_CUSTOMER] as const,
  list: (
    text: string,
    offset: number,
    limit: number,
    fields?: readonly string[]
  ) => [...customerSearchKeys.all, text, offset, limit, fields ?? []] as const,
};

export function useCustomerSearch({
  text,
  offset = 0,
  limit = 10,
  minChars = DEFAULT_MIN_CHARS,
  debounceMs = DEFAULT_DEBOUNCE_MS,
  allowEmpty = false,
  enabled = true,
  fields,
}: UseCustomerSearchParams) {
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
    queryKey: customerSearchKeys.list(debouncedText, offset, limit, fields),
    queryFn: async () => {
      const payload = {
        search: debouncedText.trim(),
        pagination: { offset, limit },
        ...(fields && fields.length > 0 && { fields: [...fields] }),
      };
      return searchCustomerList(payload);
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
