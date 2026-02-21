// apps/mobile/src/services/storage/index.ts

export * from './storageKeys';
export * from './storageService';

/* -------------------------------------------------------------------------- */
/* USAGE EXAMPLES (KEEP COMMENTED)                                            */
/* -------------------------------------------------------------------------- */

/**
import {
  // Known-key APIs (typed keys)
  setLocalValue,
  getLocalValue,
  localKeyExists,
  removeLocalValue,
  getLocalJsonValue,

  // Custom-key APIs (AsyncStorage only)
  setCustomLocalValue,
  getCustomLocalValue,
  customLocalKeyExists,
  removeCustomLocalValue,
  getCustomLocalJsonValue,

  // Types
  type StorageKey,
} from '@/src/services/storage';

// -------------------- 1) Store secure strings (tokens/ids) ------------------
// SECURE_KEYS includes: authToken, logonId, featureFlags
// These MUST be stored as string only.

await setLocalValue('authToken', 'my_token_123');
await setLocalValue('logonId', 'c2418471153@test.tld');

// featureFlags is marked secure in your keys list, so it must be string.
// If you want featureFlags as JSON, remove it from SECURE_KEYS OR store JSON as string yourself.
await setLocalValue('featureFlags', '{"newOrdersUI":true,"enableChat":false}');

// -------------------- 2) Check if key exists -------------------------------
const hasToken = await localKeyExists('authToken');
// Logger.debug('Storage', 'authToken exists?', hasToken);

// -------------------- 3) Read secure data (string only) ---------------------
const token = await getLocalValue('authToken'); // token is string | null
// Logger.debug('Storage', 'token', token);

// -------------------- 4) Delete secure data --------------------------------
await removeLocalValue('authToken');

// -------------------- 5) Custom keys (non-secure, AsyncStorage only) --------
// Use these when you want to store any key NOT defined in StorageKey union.

await setCustomLocalValue('ui.appSettings', { fontScale: 1.1, spacingMode: 'compact' });
await setCustomLocalValue('ui.breakpoint', { tablet: 768, desktop: 1024 });

// Fetch custom key (auto-JSON parse if possible)
const appSettings = await getCustomLocalValue('ui.appSettings');
// Logger.debug('Storage', 'appSettings', appSettings);

// Fetch strictly JSON (null if stored value is not valid JSON)
type AppSettings = { fontScale?: number; spacingMode?: 'compact' | 'comfortable' };
const appSettingsJson = await getCustomLocalJsonValue<AppSettings>('ui.appSettings');
// Logger.debug('Storage', 'appSettingsJson', appSettingsJson);

// Check + remove custom key
const existsUi = await customLocalKeyExists('ui.appSettings');
// Logger.debug('Storage', 'ui.appSettings exists?', existsUi);

await removeCustomLocalValue('ui.appSettings');

// -------------------- 6) Optional: getLocalJsonValue for NON-secure keys -----
// Your current StorageKey list has all keys as secure.
// If later you add a non-secure known key, you can do:
const anyJson = await getLocalJsonValue<any>('someNonSecureKnownKey' as StorageKey);
// Logger.debug('Storage', 'anyJson', anyJson);
 */
