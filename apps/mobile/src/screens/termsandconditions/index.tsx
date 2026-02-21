import { useCallback, useEffect, useMemo, useState } from 'react';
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
import {
  margin,
  padding as paddingTokens,
  typography,
  borderRadius,
} from '@glen-raven/ui';
import { useTheme } from '@glen-raven/ui/themes';

// ✅ Preferred import if you exported from packages/shared/src/api/index.ts
import type { TermsAndConditionsResponse } from '@glen-raven/shared';
import { getTermsAndConditions, Logger } from '@glen-raven/shared';

// If the above imports are not available in your current setup yet,
// use direct imports like this instead (uncomment if needed):
// import type { TermsAndConditionsResponse } from '@glen-raven/shared/src/types/profile';
// import { getTermsAndConditions } from '@glen-raven/shared/src/api/profile';

import TermsAndConditionsView from './TermsAndConditionsView';

function formatLastUpdated(dateStr?: string) {
  if (!dateStr) return '';
  // API gives YYYY-MM-DD. Construct local date to avoid timezone shifting.
  const parts = dateStr.split('-').map(n => Number(n));
  if (parts.length !== 3 || parts.some(n => Number.isNaN(n))) return dateStr;

  const [y, m, d] = parts;
  const dt = new Date(y, m - 1, d);

  try {
    return dt.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  } catch {
    return dateStr;
  }
}

export default function TermsAndConditionsScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const dynamicStyles = styles(colors);

  const [data, setData] = useState<TermsAndConditionsResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  const lastUpdatedText = useMemo(() => {
    return formatLastUpdated(data?.lastUpdated);
  }, [data?.lastUpdated]);

  const fetchTerms = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const res = await getTermsAndConditions();
      setData(res);
      return res;
    } catch (e: any) {
      const err = e instanceof Error ? e : new Error(String(e));
      Logger.error('TermsAndConditions', 'Terms & Conditions API failed', err);
      setError(err);
      Alert.alert(
        'Unable to load Terms & Conditions',
        err.message || 'Please try again.'
      );
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    let mounted = true;

    (async () => {
      try {
        const res = await getTermsAndConditions();
        if (!mounted) return;
        setData(res);
        setError(null);
      } catch (e: any) {
        if (!mounted) return;
        const err = e instanceof Error ? e : new Error(String(e));
        Logger.error(
          'TermsAndConditions',
          'Terms & Conditions API failed',
          err
        );
        setError(err);
        Alert.alert(
          'Unable to load Terms & Conditions',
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

  const onBack = () => router.back();

  // ✅ Loading state (controller-level spinner)
  if (isLoading) {
    return (
      <SafeAreaView
        style={dynamicStyles.safeArea}
        edges={['top', 'left', 'right']}
      >
        <Header title="Terms & Conditions" onBack={onBack} />

        <View style={dynamicStyles.loadingWrap}>
          <ActivityIndicator
            size="large"
            color={colors['app-primary'] ?? '#135BEC'}
          />
          <Text style={dynamicStyles.loadingText}>Loading…</Text>
        </View>
      </SafeAreaView>
    );
  }

  // ✅ Error state + retry (controller handles it)
  if (error || !data) {
    return (
      <SafeAreaView
        style={dynamicStyles.safeArea}
        edges={['top', 'left', 'right']}
      >
        <Header title="Terms & Conditions" onBack={onBack} />

        <View style={dynamicStyles.errorWrap}>
          <Text style={dynamicStyles.errorTitle}>Something went wrong</Text>
          <Text style={dynamicStyles.errorBody}>
            {error?.message || 'Unable to load Terms & Conditions.'}
          </Text>

          <Pressable
            onPress={() => fetchTerms()}
            style={({ pressed }) => [
              dynamicStyles.retryBtn,
              pressed && { opacity: 0.85 },
            ]}
          >
            <Text style={dynamicStyles.retryText}>Retry</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  // ✅ Success state → dumb view
  return (
    <TermsAndConditionsView
      onBack={onBack}
      title={data.title}
      lastUpdatedText={lastUpdatedText}
      sections={data.sections}
      links={data.links}
      supportEmail={data.supportEmail}
    />
  );
}

const styles = (colors: Record<string, string>) =>
  StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: colors['app-bg'],
    },

    loadingWrap: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: paddingTokens.xl,
    },
    loadingText: {
      marginTop: margin.md,
      fontSize: typography.fontSize.sm,
      color: colors['app-text-muted'] ?? '#616F89',
      fontWeight: typography.fontWeight.normal,
    },

    errorWrap: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: paddingTokens.xl,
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
    retryText: {
      color: '#FFFFFF',
      fontSize: typography.fontSize.base,
      fontWeight: typography.fontWeight.semibold,
    },
  });
