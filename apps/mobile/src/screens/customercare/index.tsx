import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

import { Header } from '@/src/components/ui/Header';
import CustomerCareView from './CustomerCareView';

import {
  margin,
  padding as paddingTokens,
  typography,
  borderRadius,
} from '@glen-raven/ui';
import { useTheme } from '@glen-raven/ui/themes';

// ✅ Preferred (if exported from shared index)
import type { CustomerCareDetailsResponse } from '@glen-raven/shared';
import { getCustomerCareDetails, Logger } from '@glen-raven/shared';

// ❗ If above import fails, use deep import (uncomment)
// import type { CustomerCareDetailsResponse } from '@glen-raven/shared/src/types/profile';
// import { getCustomerCareDetails } from '@glen-raven/shared/src/api/profile';

export default function CustomerCareController() {
  const router = useRouter();
  const { colors } = useTheme();
  const dynamicStyles = styles(colors);

  const [data, setData] = useState<CustomerCareDetailsResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  const handleBack = () => {
    router.back();
  };

  const fetchCustomerCare = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const res = await getCustomerCareDetails();
      setData(res);
    } catch (e: any) {
      const err = e instanceof Error ? e : new Error(String(e));
      Logger.error('CustomerCare', 'Customer Care API failed', err);
      setError(err);

      Alert.alert(
        'Unable to load Customer Care',
        err.message || 'Please try again.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    let mounted = true;

    (async () => {
      try {
        const res = await getCustomerCareDetails();
        if (!mounted) return;
        setData(res);
      } catch (e: any) {
        if (!mounted) return;
        const err = e instanceof Error ? e : new Error(String(e));
        Logger.error('CustomerCare', 'Customer Care API failed', err);
        setError(err);

        Alert.alert(
          'Unable to load Customer Care',
          err.message || 'Please try again.'
        );
      } finally {
        if (!mounted) return;
        setIsLoading(false);
      }
    })();

    return () => {
      mounted = false;
    };
  }, []);

  // ✅ Loading state
  if (isLoading) {
    return (
      <SafeAreaView
        style={dynamicStyles.safeArea}
        edges={['top', 'left', 'right']}
      >
        <Header title="Customer Care" onBack={handleBack} />
        <View style={dynamicStyles.centerWrap}>
          <ActivityIndicator
            size="large"
            color={colors['app-primary'] ?? '#135BEC'}
          />
          <Text style={dynamicStyles.helperText}>Loading…</Text>
        </View>
      </SafeAreaView>
    );
  }

  // ✅ Error state (or empty data)
  if (error || !data) {
    return (
      <SafeAreaView
        style={dynamicStyles.safeArea}
        edges={['top', 'left', 'right']}
      >
        <Header title="Customer Care" onBack={handleBack} />
        <View style={dynamicStyles.centerWrap}>
          <Text style={dynamicStyles.errorTitle}>Something went wrong</Text>
          <Text style={dynamicStyles.errorBody}>
            {error?.message || 'Unable to load Customer Care details.'}
          </Text>

          <Pressable
            onPress={fetchCustomerCare}
            style={({ pressed }) => [
              dynamicStyles.retryBtn,
              pressed && { opacity: 0.85 },
            ]}
          >
            <Text style={dynamicStyles.retryBtnText}>Retry</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  // ✅ Success
  return <CustomerCareView onBack={handleBack} data={data} />;
}

const styles = (colors: Record<string, string>) =>
  StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: colors['app-bg'],
    },

    centerWrap: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: paddingTokens.xl,
    },

    helperText: {
      marginTop: margin.md,
      fontSize: typography.fontSize.sm,
      color: colors['app-text-muted'] ?? '#616F89',
      fontWeight: typography.fontWeight.normal,
    },

    errorTitle: {
      fontSize: typography.fontSize.lg,
      fontWeight: typography.fontWeight.bold,
      color: colors['app-text-primary'] ?? '#0D121B',
      marginBottom: margin.sm,
      textAlign: 'center',
    },

    errorBody: {
      fontSize: typography.fontSize.sm,
      fontWeight: typography.fontWeight.normal,
      color: colors['app-text-muted'] ?? '#616F89',
      textAlign: 'center',
      lineHeight: 20,
      marginBottom: margin.lg,
    },

    retryBtn: {
      backgroundColor: colors['app-primary'] ?? '#135BEC',
      paddingVertical: paddingTokens.lg,
      paddingHorizontal: paddingTokens.xl,
      borderRadius: borderRadius.lg,
      minWidth: 140,
      alignItems: 'center',
      justifyContent: 'center',
    },

    retryBtnText: {
      color: '#FFFFFF',
      fontSize: typography.fontSize.base,
      fontWeight: typography.fontWeight.semibold,
    },
  });
