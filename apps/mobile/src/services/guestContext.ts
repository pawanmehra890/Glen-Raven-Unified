/**
 * Guest-to-authenticated transition: capture browsing context before sending
 * guest to login, store with TTL, restore after successful auth.
 * - Single key per device (strict session isolation).
 * - Validation + sanitization before restore.
 * - Graceful fallback to default route on failure.
 */

import {
  getCustomLocalValue,
  removeCustomLocalValue,
  setCustomLocalValue,
} from '@/src/services/storage';
import { Logger } from '@glen-raven/shared';

const GUEST_CONTEXT_KEY = 'guestContext';
const TTL_MS = 30 * 60 * 1000; // 30 minutes

/** Allowed pathnames for restore (safe, non-auth routes). */
const ALLOWED_PATHNAMES = new Set([
  '/(tabs)/home',
  '/(tabs)/shop',
  '/(tabs)/cart',
  '/(tabs)/account',
  '/productlist',
  '/materialproduct',
  '/quickorder',
  '/productdetails',
  '/fabricView',
  '/searchproduct',
  '/shopproduct',
  '/mylist',
  '/orders',
]);

const MAX_STRING_LENGTH = 500;
const MAX_PARAMS_KEYS = 20;

export interface GuestContextPayload {
  pathname: string;
  params?: Record<string, string>;
  search?: string;
  filters?: Record<string, unknown>;
  selections?: Record<string, unknown>;
  formData?: Record<string, unknown>;
}

export interface StoredGuestContext extends GuestContextPayload {
  capturedAt: number;
}

function isAllowedPathname(pathname: string): boolean {
  if (!pathname || typeof pathname !== 'string') return false;
  const normalized = pathname.replace(/^\//, '/').trim();
  if (!normalized) return false;
  // Exact match or prefix match for (tabs) routes
  if (ALLOWED_PATHNAMES.has(normalized)) return true;
  if (normalized.startsWith('/(tabs)/')) return true;
  // Deny auth/sensitive routes
  if (
    /^\/(login|forgotpassword|signup|register|profile|security|editprofile)/i.test(
      normalized
    )
  ) {
    return false;
  }
  return false;
}

function sanitizeString(value: unknown): string {
  if (value == null) return '';
  const s = String(value).trim();
  return s.length > MAX_STRING_LENGTH ? s.slice(0, MAX_STRING_LENGTH) : s;
}

function sanitizeParams(obj: unknown): Record<string, string> {
  if (obj == null || typeof obj !== 'object' || Array.isArray(obj))
    return {};
  const record = obj as Record<string, unknown>;
  const out: Record<string, string> = {};
  const keys = Object.keys(record).slice(0, MAX_PARAMS_KEYS);
  for (const k of keys) {
    if (typeof k !== 'string') continue;
    const v = record[k];
    if (v === undefined || v === null) continue;
    out[k] = sanitizeString(v);
  }
  return out;
}

function sanitizeOptionalObject(obj: unknown): Record<string, unknown> | undefined {
  if (obj == null || typeof obj !== 'object' || Array.isArray(obj))
    return undefined;
  const record = obj as Record<string, unknown>;
  const out: Record<string, unknown> = {};
  const keys = Object.keys(record).slice(0, MAX_PARAMS_KEYS);
  for (const k of keys) {
    if (typeof k !== 'string') continue;
    const v = record[k];
    if (v === undefined || v === null) continue;
    if (typeof v === 'string') out[k] = sanitizeString(v);
    else if (typeof v === 'number' || typeof v === 'boolean') out[k] = v;
    else if (typeof v === 'object' && v !== null && !Array.isArray(v))
      out[k] = sanitizeOptionalObject(v) ?? {};
  }
  return Object.keys(out).length ? out : undefined;
}

/**
 * Capture current guest context and store with TTL.
 * Call before navigating to login when user is guest.
 * Logs capture success; no-op if pathname not allowed.
 */
export async function captureGuestContext(
  context: GuestContextPayload
): Promise<void> {
  try {
    if (!isAllowedPathname(context.pathname)) {
      Logger.debug(
        'GuestContext',
        'Capture skipped: pathname not allowed',
        { pathname: context.pathname }
      );
      return;
    }
    const payload: StoredGuestContext = {
      pathname: context.pathname,
      params: sanitizeParams(context.params),
      search: context.search != null ? sanitizeString(context.search) : undefined,
      filters: sanitizeOptionalObject(context.filters),
      selections: sanitizeOptionalObject(context.selections),
      formData: sanitizeOptionalObject(context.formData),
      capturedAt: Date.now(),
    };
    await setCustomLocalValue(GUEST_CONTEXT_KEY, payload);
    Logger.info('GuestContext', 'Guest context captured', {
      pathname: payload.pathname,
      capturedAt: payload.capturedAt,
    });
  } catch (e) {
    Logger.error('GuestContext', 'Capture failed', e);
  }
}

/**
 * Retrieve, validate, and clear stored guest context.
 * Returns validated context for redirect, or null if expired/invalid/missing.
 * Logs restore success or failure.
 */
export async function getAndClearGuestContext(): Promise<GuestContextPayload | null> {
  try {
    const raw = await getCustomLocalValue(GUEST_CONTEXT_KEY);
    await removeCustomLocalValue(GUEST_CONTEXT_KEY);

    if (raw == null) {
      Logger.debug('GuestContext', 'Restore skipped: no stored context');
      return null;
    }

    const parsed = raw as StoredGuestContext;
    if (typeof parsed !== 'object' || parsed === null) {
      Logger.warn('GuestContext', 'Restore failed: invalid stored data');
      return null;
    }

    const capturedAt =
      typeof parsed.capturedAt === 'number' ? parsed.capturedAt : 0;
    if (Date.now() - capturedAt > TTL_MS) {
      Logger.info('GuestContext', 'Restore failed: context expired', {
        capturedAt,
        ageMs: Date.now() - capturedAt,
      });
      return null;
    }

    if (!isAllowedPathname(parsed.pathname)) {
      Logger.warn('GuestContext', 'Restore failed: pathname not authorized', {
        pathname: parsed.pathname,
      });
      return null;
    }

    const restored: GuestContextPayload = {
      pathname: parsed.pathname,
      params: sanitizeParams(parsed.params),
      search:
        parsed.search != null ? sanitizeString(parsed.search) : undefined,
      filters: sanitizeOptionalObject(parsed.filters),
      selections: sanitizeOptionalObject(parsed.selections),
      formData: sanitizeOptionalObject(parsed.formData),
    };

    Logger.info('GuestContext', 'Restore success', {
      pathname: restored.pathname,
    });
    return restored;
  } catch (e) {
    Logger.error('GuestContext', 'Restore failed', e);
    try {
      await removeCustomLocalValue(GUEST_CONTEXT_KEY);
    } catch {
      // ignore
    }
    return null;
  }
}

/**
 * Clear any stored guest context (e.g. on logout).
 * Ensures no cross-user leakage.
 */
export async function clearGuestContext(): Promise<void> {
  try {
    await removeCustomLocalValue(GUEST_CONTEXT_KEY);
    Logger.debug('GuestContext', 'Stored context cleared');
  } catch (e) {
    Logger.warn('GuestContext', 'Clear failed', e);
  }
}

/**
 * Capture current guest context and navigate to login.
 * Call from guest-only flows (e.g. "Login for Price", "Add to cart" as guest).
 */
export async function captureGuestContextAndNavigateToLogin(
  context: GuestContextPayload,
  navigate: () => void
): Promise<void> {
  await captureGuestContext(context);
  navigate();
}
