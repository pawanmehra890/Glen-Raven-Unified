import { useQuery } from '@tanstack/react-query';
import { getPromoBanners } from '../../api/mobile-dashboard';
import { QUERY_KEYS } from '../../constants';
import type { PromoBanner } from '../../types/dashboard';

export const promoBannersKeys = {
  all: [QUERY_KEYS.PROMO_BANNERS] as const,
  list: () => [...promoBannersKeys.all, 'list'] as const,
};

interface UsePromoBannersQueryOptions {
  /** Log the API response to console (default: true in __DEV__) */
  logResponse?: boolean;
  /** WCToken from mobile login; when provided, used only for this API request */
  wcToken?: string | null;
}

/**
 * Fetches promo banners for the home screen.
 * Pass wcToken (from storage after login) to use it only for this API.
 */
export function usePromoBannersQuery(options?: UsePromoBannersQueryOptions) {
  const isDev =
    typeof (globalThis as unknown as { __DEV__?: boolean }).__DEV__ !==
      'undefined' && (globalThis as unknown as { __DEV__?: boolean }).__DEV__;
  const shouldLog = options?.logResponse ?? isDev;
  const wcToken = options?.wcToken;

  const query = useQuery({
    queryKey: [...promoBannersKeys.list(), wcToken ?? 'none'],
    queryFn: async () => {
      const response = await getPromoBanners(wcToken ?? undefined);
      if (shouldLog) {
        console.warn(
          '[usePromoBannersQuery] Response:',
          JSON.stringify(response, null, 2)
        );
      }
      return response;
    },
    enabled: wcToken !== undefined,
    staleTime: 5 * 60 * 1000, // 5 minutes
    onSuccess: (data: PromoBanner) => {
      if (shouldLog && data) {
        console.warn(
          '[usePromoBannersQuery] onSuccess – Parsed payload:',
          JSON.stringify(data, null, 2)
        );
      }
    },
  });

  return query;
}
