import { useAuthStore } from '../stores/auth.store';

declare const process: { env?: Record<string, string | undefined> };

/**
 * Default loginid from env (VITE_API_LOGIN_ID). Set in .env, used in BFF API request bodies.
 */
export function getBffLoginId(): string {
  const envLoginId =
    typeof process !== 'undefined' && process.env?.VITE_API_LOGIN_ID;
  if (envLoginId) return envLoginId;
  const user = useAuthStore.getState().user;
  return (user?.email ?? user?.id ?? '').toString();
}

/**
 * Token for BFF APIs (payload body + Authorization Bearer).
 * Use VITE_API_TOKEN from .env – same token for both header and body.
 */
export function getBffToken(): string {
  const envToken =
    typeof process !== 'undefined' && process.env?.VITE_API_TOKEN;
  if (envToken) return envToken;
  const state = useAuthStore.getState();
  return state.envTokenData?.access_token ?? state.accessToken ?? '';
}

/**
 * Returns { loginid, token } for BFF API request bodies. Use in any API that requires them.
 */
export function getBffAuthPayload(): { loginid: string; token: string } {
  return {
    loginid: getBffLoginId(),
    token: getBffToken(),
  };
}
