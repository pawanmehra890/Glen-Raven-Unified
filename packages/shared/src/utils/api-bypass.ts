/**
 * Returns true when API failures should be bypassed – callers can still proceed
 * (e.g. navigate to next screen) even if the API fails.
 * Use for: attach, create draft order, or any API where you want to allow bypass on failure.
 * Set VITE_BYPASS_API_ON_FAILURE=true in .env to enable.
 */
export function shouldBypassApiOnFailure(): boolean {
  if (typeof process === 'undefined' || !process.env) return false;
  const val = process.env.VITE_BYPASS_API_ON_FAILURE;
  return val === 'true' || val === '1';
}
