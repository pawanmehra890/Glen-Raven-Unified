import type { AxiosError } from 'axios';

/**
 * Backend error item format returned by APIs.
 * Example: { "ErrorDescription": "...", "ErrorUniqueExceptionId": null, "ErrorCode": "YCP0427", "httpcode": 400 }
 */
export interface BackendErrorItem {
  ErrorDescription: string;
  ErrorUniqueExceptionId: string | null;
  ErrorCode: string | null;
  httpcode: number;
}

/**
 * Global API error response shape: { errors: BackendErrorItem[] }
 */
export interface BackendErrorResponse {
  errors: BackendErrorItem[];
}

function isBackendErrorItem(item: unknown): item is BackendErrorItem {
  if (!item || typeof item !== 'object') return false;
  const o = item as Record<string, unknown>;
  return (
    typeof o.ErrorDescription === 'string' &&
    (o.ErrorUniqueExceptionId === null ||
      typeof o.ErrorUniqueExceptionId === 'string') &&
    (o.ErrorCode === null || typeof o.ErrorCode === 'string') &&
    typeof o.httpcode === 'number'
  );
}

/**
 * Error code returned when user is not authenticated (e.g. token invalid/expired).
 * Used to trigger token refetch and retry in axios interceptors.
 */
export const ERROR_CODE_UNAUTHENTICATED = 'YCP0427';

/**
 * Type guard: true when response data is the structured { errors: [...] } format.
 */
export function isBackendErrorResponse(
  data: unknown
): data is BackendErrorResponse {
  if (!data || typeof data !== 'object') return false;
  const o = data as Record<string, unknown>;
  if (!Array.isArray(o.errors) || o.errors.length === 0) return false;
  return o.errors.every(isBackendErrorItem);
}

/**
 * True when response data is the backend error format with first error code YCP0427 (not authenticated).
 * Used with HTTP 400 to trigger token refetch and retry.
 */
export function isUnauthenticatedBackendResponse(data: unknown): boolean {
  if (!isBackendErrorResponse(data)) return false;
  const first = data.errors[0];
  return first?.ErrorCode === ERROR_CODE_UNAUTHENTICATED;
}

/**
 * API error with normalized fields from backend format or fallback from response/status.
 * All API failures should reject with this so callers get consistent error.message and optional code/httpCode.
 */
export class ApiError extends Error {
  readonly code: string | null;
  readonly httpCode: number;
  readonly errorId: string | null;
  readonly errors: BackendErrorItem[];

  constructor(
    message: string,
    options: {
      code?: string | null;
      httpCode?: number;
      errorId?: string | null;
      errors?: BackendErrorItem[];
      cause?: unknown;
    } = {}
  ) {
    super(message);
    this.name = 'ApiError';
    this.code = options.code ?? null;
    this.httpCode = options.httpCode ?? 0;
    this.errorId = options.errorId ?? null;
    this.errors = options.errors ?? [];
    if (options.cause !== undefined) {
      (this as Error & { cause?: unknown }).cause = options.cause;
    }
    Object.setPrototypeOf(this, ApiError.prototype);
  }
}

/**
 * Try to get a message from backend response data (any shape). Returns null if none found.
 * Use this so we never show a local fallback when the backend sent an error message.
 */
export function getBackendErrorMessage(data: unknown): string | null {
  if (data == null) return null;
  if (typeof data === 'string') return data || null;
  if (typeof data !== 'object') return null;
  const o = data as Record<string, unknown>;
  if (Array.isArray(o.errors) && o.errors.length > 0) {
    const first = o.errors[0] as Record<string, unknown>;
    if (typeof first.ErrorDescription === 'string')
      return first.ErrorDescription;
  }
  if (typeof o.ErrorDescription === 'string') return o.ErrorDescription;
  if (typeof o.message === 'string') return o.message;
  if (typeof o.error_description === 'string') return o.error_description;
  if (typeof o.error === 'string') return o.error;
  return null;
}

/**
 * Build ApiError from Axios error: use backend message only; generic fallback only when backend sent nothing.
 */
export function parseApiError(error: AxiosError): ApiError {
  const data = error.response?.data;
  const status = error.response?.status ?? 0;

  if (isBackendErrorResponse(data)) {
    const first = data.errors[0];
    const message =
      first.ErrorDescription ||
      getBackendErrorMessage(data) ||
      'API request failed';
    return new ApiError(message, {
      code: first.ErrorCode ?? null,
      httpCode: first.httpcode ?? status,
      errorId: first.ErrorUniqueExceptionId ?? null,
      errors: data.errors,
      cause: error,
    });
  }

  const backendMessage = getBackendErrorMessage(data);
  const message = backendMessage ?? (error.message || 'API request failed');

  return new ApiError(String(message), {
    httpCode: status,
    cause: error,
  });
}
