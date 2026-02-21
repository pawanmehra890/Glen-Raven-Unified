// define the keys here for using secure storage or for the keys to be known.

// Storage keys can be any of these values defined here.
export type StorageKey =
  | 'authToken'
  | 'logonId'
  | 'featureFlags'
  | 'recentlyViewedProducts';

// these keys will be stored in encrypted format Strictly <2k data so use only for tokens.
export const SECURE_KEYS = new Set<StorageKey>([
  'authToken',
  'logonId',
]);

// define all keys here for them to become known keys.
export const ALL_KEYS: StorageKey[] = [
  'authToken',
  'logonId',
  'featureFlags',
  'recentlyViewedProducts',
];
