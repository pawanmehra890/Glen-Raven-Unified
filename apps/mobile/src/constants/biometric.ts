/**
 * Storage keys and types for biometric authentication.
 */

export const BIOMETRIC_ENABLED_KEY = '@glen_raven_biometric_enabled';
export const BIOMETRIC_CREDENTIALS_KEY = '@glen_raven_biometric_credentials';

export interface BiometricStoredCredentials {
  logonId: string;
  logonPassword: string;
}
