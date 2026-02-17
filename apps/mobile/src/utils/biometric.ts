import { Platform } from 'react-native';

export interface HandleBiometricOptions {
  promptMessage?: string;
}

/**
 * Runs device biometric authentication (Face ID on iOS, fingerprint on Android).
 * Lazy-loads expo-local-authentication so the app can start on physical devices / Expo Go
 * even if the native module is unavailable. Returns false when hardware is missing, not enrolled,
 * or on any error (e.g. user cancel).
 *
 * @returns true if authentication succeeded, false otherwise.
 */
export async function handleBiometricAuthentication(
  options?: HandleBiometricOptions
): Promise<boolean> {
  try {
    console.log('[Biometric] Loading native module...');
    const LocalAuthentication = await import('expo-local-authentication');

    const hasHardware = await LocalAuthentication.hasHardwareAsync();
    console.log('[Biometric] hasHardware:', hasHardware);
    if (!hasHardware) {
      console.log(
        '[Biometric] No biometric hardware available (e.g. emulator)'
      );
      return false;
    }

    const isEnrolled = await LocalAuthentication.isEnrolledAsync();
    console.log('[Biometric] isEnrolled:', isEnrolled);
    if (!isEnrolled) {
      console.log('[Biometric] No biometrics enrolled on device');
      return false;
    }

    const promptMessage = options?.promptMessage ?? 'Authenticate to sign in';
    console.log('[Biometric] Starting authenticateAsync...');
    const result = await LocalAuthentication.authenticateAsync({
      promptMessage,
    });

    console.log(
      '[Biometric] authenticateAsync result:',
      result.success,
      result
    );
    return result.success;
  } catch (err) {
    console.warn('[Biometric] Error:', err);
    return false;
  }
}

/**
 * Platform-specific label for the biometric login button.
 */
export function getBiometricButtonLabel(): string {
  return Platform.OS === 'ios'
    ? 'Login with Face ID'
    : 'Login with Fingerprint';
}
