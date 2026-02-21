import { Logger } from '@glen-raven/shared';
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
    Logger.debug('Biometric', 'Loading native module');
    const LocalAuthentication = await import('expo-local-authentication');

    const hasHardware = await LocalAuthentication.hasHardwareAsync();
    Logger.debug('Biometric', 'hasHardware', hasHardware);
    if (!hasHardware) {
      Logger.debug(
        'Biometric',
        'No biometric hardware available (e.g. emulator)'
      );
      return false;
    }

    const isEnrolled = await LocalAuthentication.isEnrolledAsync();
    Logger.debug('Biometric', 'isEnrolled', isEnrolled);
    if (!isEnrolled) {
      Logger.debug('Biometric', 'No biometrics enrolled on device');
      return false;
    }

    const promptMessage = options?.promptMessage ?? 'Authenticate to sign in';
    Logger.debug('Biometric', 'Starting authenticateAsync');
    const result = await LocalAuthentication.authenticateAsync({
      promptMessage,
    });

    Logger.debug('Biometric', 'authenticateAsync result', {
      success: result.success,
      result,
    });
    return result.success;
  } catch (err) {
    Logger.warn('Biometric', 'Error', err);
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
