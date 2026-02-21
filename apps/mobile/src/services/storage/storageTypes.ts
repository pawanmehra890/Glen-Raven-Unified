//helpers to convert data types (json to string and so on)

export type JsonPrimitive = string | number | boolean | null;
export type JsonValue =
  | JsonPrimitive
  | JsonValue[]
  | { [key: string]: JsonValue };

//f1 converts string to json
//f2 converts string to json if string is a stringified json or else returns string
//f3 converts string to json or a null value

/**
 * Converts input to a storable string.
 * - If already string -> return as-is
 * - Else -> JSON.stringify
 */
export function toStorageString(value: unknown): string {
  if (typeof value === 'string') return value;
  return JSON.stringify(value);
}

/**
 * Try parse JSON. If parsing fails, return the original string.
 * This is useful for non-secure/custom keys where you may store either:
 * - a raw string
 * - or a JSON string
 */
export function tryParseJson(raw: string): unknown {
  try {
    return JSON.parse(raw);
  } catch {
    return raw;
  }
}

/**
 * Strict JSON parse.
 * - Returns parsed value if JSON
 * - Returns null if invalid JSON
 */
export function parseJsonOrNull<T>(raw: string): T | null {
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}
