import { clearSession } from '@/src/services/session';
import { useAuthStore } from '@glen-raven/shared';
import { useRouter } from 'expo-router';
import { useEffect, useRef } from 'react';

/**
 * When the API returns 401/403, the shared axios interceptor sets sessionInvalid.
 * This component reacts by clearing persisted session and redirecting to login.
 */
export function SessionInvalidHandler() {
  const router = useRouter();
  const sessionInvalid = useAuthStore(state => state.sessionInvalid);
  const setSessionInvalid = useAuthStore(state => state.setSessionInvalid);
  const handlingRef = useRef(false);

  useEffect(() => {
    if (!sessionInvalid || handlingRef.current) return;
    handlingRef.current = true;
    clearSession()
      .then(() => {
        setSessionInvalid(false);
        router.replace('/login');
      })
      .finally(() => {
        handlingRef.current = false;
      });
  }, [sessionInvalid, setSessionInvalid, router]);

  return null;
}
