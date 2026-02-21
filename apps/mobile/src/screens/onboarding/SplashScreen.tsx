import { LogoIcon } from '@/assets/icons';
import { getLocalValue } from '@/src/services/storage';
import { useAuthStore, type MobileLoginResponse } from '@glen-raven/shared';
import { useTheme } from '@glen-raven/ui/themes';
import { useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';

const MIN_SPLASH_MS = 1500;

const SplashScreen: React.FC = () => {
  const { colors } = useTheme();
  const router = useRouter();

  useEffect(() => {
    let cancelled = false;

    const restoreAndNavigate = async () => {
      const start = Date.now();
      try {
        const raw = await getLocalValue('mobileAuthResponse');
        if (cancelled) return;

        const parsed =
          raw != null && typeof raw === 'string'
            ? (() => {
                try {
                  return JSON.parse(raw) as Record<string, unknown>;
                } catch {
                  return null;
                }
              })()
            : null;

        const hasValidSession =
          parsed &&
          typeof parsed.WCToken === 'string' &&
          String(parsed.WCToken).trim().length > 0;

        if (hasValidSession) {
          useAuthStore
            .getState()
            .setMobileAuth(parsed as unknown as MobileLoginResponse);
          useAuthStore.getState().setGuest(false);
          const elapsed = Date.now() - start;
          const delay = Math.max(0, MIN_SPLASH_MS - elapsed);
          setTimeout(() => {
            if (!cancelled) router.replace('/(tabs)/home' as any);
          }, delay);
        } else {
          useAuthStore.getState().clearMobileAuth();
          const elapsed = Date.now() - start;
          const delay = Math.max(0, MIN_SPLASH_MS - elapsed);
          setTimeout(() => {
            if (!cancelled) router.replace('/login');
          }, delay);
        }
      } catch {
        if (!cancelled) {
          useAuthStore.getState().clearMobileAuth();
          router.replace('/login');
        }
      }
    };

    restoreAndNavigate();
    return () => {
      cancelled = true;
    };
  }, [router]);

  return (
    <View style={[styles.container, { backgroundColor: colors['app-bg'] }]}>
      <LogoIcon width={100} height={40} />
    </View>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
