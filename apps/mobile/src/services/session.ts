import { removeLocalValue } from '@/src/services/storage';
import { useAuthStore } from '@glen-raven/shared';

/**
 * Clears both persisted session (Remember Me) and in-memory auth state.
 * Call on logout and when session is invalid (e.g. 401).
 */
export async function clearSession(): Promise<void> {
  await removeLocalValue('mobileAuthResponse');
  useAuthStore.getState().clearMobileAuth();
  useAuthStore.getState().clearAuth();
  useAuthStore.getState().setGuest(false);
}
