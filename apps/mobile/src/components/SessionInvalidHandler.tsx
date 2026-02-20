import { clearSession } from '@/src/services/session';
import { useAuthStore } from '@glen-raven/shared';
import { useRouter, usePathname } from 'expo-router';
import { useEffect, useRef } from 'react';

/**
 * When the API returns 401/403, the shared axios interceptor sets sessionInvalid.
 * This component reacts by clearing persisted session and redirecting to login.
 * Skips redirect when already on login to prevent infinite loop from 401 on login screen.
 */
export function SessionInvalidHandler() {
  const router = useRouter();
  const pathname = usePathname();
  const sessionInvalid = useAuthStore(state => state.sessionInvalid);
  const setSessionInvalid = useAuthStore(state => state.setSessionInvalid);
  const handlingRef = useRef(false);

  useEffect(() => {
    if (!sessionInvalid || handlingRef.current) return;
    handlingRef.current = true;
    const isLoginScreen =
      pathname === 'login' ||
      (typeof pathname === 'string' && pathname.includes('login'));
    clearSession()
      .then(() => {
        setSessionInvalid(false);
        if (!isLoginScreen) {
          router.replace('/login');
        }
      })
      .finally(() => {
        handlingRef.current = false;
      });
  }, [sessionInvalid, setSessionInvalid, router, pathname]);

  return null;
}
