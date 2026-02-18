import { removeLocalValue } from '@/src/services/storage';
import { useAuthStore } from '@glen-raven/shared';
import { clearGuestContext } from '@/src/services/guestContext';

/**
 * Clears both persisted session (Remember Me) and in-memory auth state.
 * Also clears any stored guest context for session isolation.
 * Call on logout and when session is invalid (e.g. 401).
 */
export async function clearSession(): Promise<void> {
  await removeLocalValue('mobileAuthResponse');
  await clearGuestContext();
  useAuthStore.getState().clearMobileAuth();
  useAuthStore.getState().clearAuth();
  useAuthStore.getState().setGuest(false);
}
