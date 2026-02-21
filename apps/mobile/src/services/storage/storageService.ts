// in this file lies all the functions related to local storage.

import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';
import { ALL_KEYS, SECURE_KEYS, StorageKey } from './storageKeys';
import { parseJsonOrNull, toStorageString, tryParseJson } from './storageTypes';

/**
 * Simple Storage Service
 * - Known keys (StorageKey):
 *   - If key is secure -> SecureStore (string only)
 *   - If key is not secure -> AsyncStorage (string or JSON string)
 *
 * - Custom keys (string):
 *   - ONLY AsyncStorage (non-encrypted)
 *   - Can store string or JSON (stored as string)
 *   - On get: tries to return JSON if possible, otherwise returns string
 */

// Helper functions below

// function to check if this is a known key
export function isKnownStorageKey(key: string): key is StorageKey {
  return (ALL_KEYS as string[]).includes(key);
}

// function to check if it is a secure key
export function isSecureStorageKey(key: StorageKey): boolean {
  return SECURE_KEYS.has(key);
}

// function to check if expo secure store is available and initiated
async function assertSecureStoreAvailable(): Promise<void> {
  const available = await SecureStore.isAvailableAsync();
  if (!available) {
    throw new Error(
      'SecureStore is not available in this environment. Cannot store secure keys safely.'
    );
  }
}

// this function asserts that a known key value cannot be used as custom key.
function assertCustomKeyAllowed(customKey: string): void {
  if (isKnownStorageKey(customKey)) {
    throw new Error(
      `Custom key "${customKey}" is a known StorageKey. Use the known-key APIs (setLocalValue/getLocalValue/removeLocalValue/localKeyExists) instead.`
    );
  }
}

// this function verifies if the known key exists if passed.
export async function localKeyExists(key: StorageKey): Promise<boolean> {
  if (isSecureStorageKey(key)) {
    await assertSecureStoreAvailable();
    const v = await SecureStore.getItemAsync(key);
    return v !== null && v !== undefined;
  }

  const v = await AsyncStorage.getItem(key);
  return v !== null && v !== undefined;
}

/**
 * Store/update known key.
 *
 * Rules:
 * - Secure keys: STRING ONLY (tokens, ids). If you pass non-string -> throws.
 * - Non-secure keys: can be string OR JSON (object/array/number/boolean)
 *   - stored as string (JSON.stringify if not string)
 */
export async function setLocalValue(
  key: StorageKey,
  value: unknown
): Promise<void> {
  // dont store null or undefined values
  if (value === null || value === undefined) {
    await removeLocalValue(key);
    return;
  }

  // store in secure if secure key
  if (isSecureStorageKey(key)) {
    await assertSecureStoreAvailable();

    if (typeof value !== 'string') {
      throw new Error(
        `Secure key "${key}" must be stored as a string only (tokens/ids).`
      );
    }

    await SecureStore.setItemAsync(key, value);
    return;
  }

  // Non-secure known keys (if you ever add any later)
  const str = toStorageString(value);
  await AsyncStorage.setItem(key, str);
}

/**
 * Get known key.
 *
 * Rules:
 * - Secure keys: returns string | null (NO JSON parsing)
 * - Non-secure keys: returns parsed JSON if stored JSON, otherwise string
 */
export async function getLocalValue(
  key: StorageKey
): Promise<string | unknown | null> {
  if (isSecureStorageKey(key)) {
    await assertSecureStoreAvailable();
    const v = await SecureStore.getItemAsync(key);
    return v ?? null; // secure keys are string only
  }

  const raw = await AsyncStorage.getItem(key);
  if (!raw) return null;
  return tryParseJson(raw);
}

/**
 * Get non-secure known key as JSON only (returns null if not JSON).
 * (Safe helper if you want "JSON back" behavior.)
 *
 * Note: Secure keys are string only, so JSON is not supported.
 */
export async function getLocalJsonValue<T>(key: StorageKey): Promise<T | null> {
  if (isSecureStorageKey(key)) {
    throw new Error(
      `getLocalJsonValue is not supported for secure key "${key}" (secure keys are string only).`
    );
  }

  const raw = await AsyncStorage.getItem(key);
  if (!raw) return null;
  return parseJsonOrNull<T>(raw);
}

/**
 * Remove known key from its correct backend.
 */
export async function removeLocalValue(key: StorageKey): Promise<void> {
  if (isSecureStorageKey(key)) {
    await assertSecureStoreAvailable();
    await SecureStore.deleteItemAsync(key);
    return;
  }

  await AsyncStorage.removeItem(key);
}

/* ------------------------- Custom Key APIs --------------------------- */

/**
 * Check if a custom key exists in AsyncStorage.
 */
export async function customLocalKeyExists(
  customKey: string
): Promise<boolean> {
  assertCustomKeyAllowed(customKey);
  const v = await AsyncStorage.getItem(customKey);
  return v !== null && v !== undefined;
}

/**
 * Store/update custom key (AsyncStorage only).
 * - If value is string -> store as-is
 * - Else -> JSON.stringify and store
 */
export async function setCustomLocalValue(
  customKey: string,
  value: unknown
): Promise<void> {
  assertCustomKeyAllowed(customKey);

  if (value === null || value === undefined) {
    await removeCustomLocalValue(customKey);
    return;
  }

  const str = toStorageString(value);
  await AsyncStorage.setItem(customKey, str);
}

/**
 * Get custom key (AsyncStorage only).
 * - returns parsed JSON if possible
 * - otherwise returns raw string
 */
export async function getCustomLocalValue(
  customKey: string
): Promise<string | unknown | null> {
  assertCustomKeyAllowed(customKey);

  const raw = await AsyncStorage.getItem(customKey);
  if (!raw) return null;
  return tryParseJson(raw);
}

/**
 * Get custom key strictly as JSON.
 * - returns parsed JSON if valid JSON
 * - returns null if not JSON
 */
export async function getCustomLocalJsonValue<T>(
  customKey: string
): Promise<T | null> {
  assertCustomKeyAllowed(customKey);

  const raw = await AsyncStorage.getItem(customKey);
  if (!raw) return null;
  return parseJsonOrNull<T>(raw);
}

/**
 * Remove custom key (AsyncStorage only).
 */
export async function removeCustomLocalValue(customKey: string): Promise<void> {
  assertCustomKeyAllowed(customKey);
  await AsyncStorage.removeItem(customKey);
}
