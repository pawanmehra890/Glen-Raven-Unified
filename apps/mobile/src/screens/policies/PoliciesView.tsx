import React, { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Linking,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import FontAwesome from '@expo/vector-icons/FontAwesome';

import { Header } from '@/src/components/ui/Header';
import { TextInput } from '@/src/components/ui/TextInput';
import {
  borderRadius,
  margin,
  padding as paddingTokens,
  typography,
} from '@glen-raven/ui';
import { useTheme } from '@glen-raven/ui/themes';

import type {
  PrivacyPoliciesResponse,
  PrivacyPoliciesItem,
  PrivacyPoliciesAttachment,
} from '@glen-raven/shared/types/profile';

interface Props {
  onBack: () => void;
  data: PrivacyPoliciesResponse | null;
  isLoading: boolean;
  error: string | null;
  onRetry?: () => void;
  onDownloadPdf?: (
    attachment: PrivacyPoliciesAttachment,
    item: PrivacyPoliciesItem
  ) => void;
}

function formatLastUpdated(lastUpdated?: string) {
  if (!lastUpdated) return '';
  const d = new Date(lastUpdated);
  if (Number.isNaN(d.getTime())) return lastUpdated;
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: '2-digit',
  });
}

/**
 * Backend icon values: "shield" | "receipt" | "lock" | "file"
 * Expo FontAwesome is FA4 -> "receipt" not available, map safely.
 */
function mapIconToFA(icon?: string) {
  const key = (icon ?? '').toLowerCase();
  switch (key) {
    case 'shield':
      return 'shield';
    case 'receipt':
      return 'reply'; // closest match used in your old mock
    case 'lock':
      return 'lock';
    case 'file':
      return 'file-text-o';
    default:
      return 'file-text-o';
  }
}

function pickPdfAttachment(item: PrivacyPoliciesItem) {
  const list = item.attachments ?? [];
  const pdf = list.find(a => (a.type ?? '').toUpperCase() === 'PDF' && a.url);
  return pdf ?? list[0];
}

export default function PoliciesView({
  onBack,
  data,
  isLoading,
  error,
  onRetry,
  onDownloadPdf,
}: Props) {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const dynamicStyles = styles(colors);

  const [search, setSearch] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    if (!expandedId && data?.items?.length) {
      setExpandedId(data.items[0].id);
    }
  }, [data?.items, expandedId]);

  const lastUpdatedLabel = useMemo(
    () => formatLastUpdated(data?.lastUpdated),
    [data?.lastUpdated]
  );

  const searchEnabled = Boolean(data?.searchEnabled);

  const filteredItems = useMemo(() => {
    const items = data?.items ?? [];
    if (!searchEnabled) return items;

    const q = search.trim().toLowerCase();
    if (!q) return items;

    return items.filter(it => {
      const t = (it.title ?? '').toLowerCase();
      const s = (it.summary ?? '').toLowerCase();
      const e = (it.expandedContent ?? '').toLowerCase();
      return t.includes(q) || s.includes(q) || e.includes(q);
    });
  }, [data?.items, search, searchEnabled]);

  const toggleExpanded = (id: string) => {
    setExpandedId(prev => (prev === id ? null : id));
  };

  const handleDownloadPdf = (item: PrivacyPoliciesItem) => {
    const attachment = pickPdfAttachment(item);
    if (!attachment?.url) return;

    if (onDownloadPdf) {
      onDownloadPdf(attachment, item);
      return;
    }

    Linking.openURL(attachment.url).catch(() => {});
  };

  const searchIcon = <FontAwesome name="search" size={18} color="#000000" />;

  return (
    <SafeAreaView
      style={dynamicStyles.safeArea}
      edges={['top', 'left', 'right']}
    >
      <Header title={data?.title ?? 'Policies'} onBack={onBack} />

      {isLoading ? (
        <View style={dynamicStyles.centerWrap}>
          <ActivityIndicator size="large" />
        </View>
      ) : error ? (
        <View style={dynamicStyles.centerWrap}>
          <Text style={dynamicStyles.errorTitle}>Something went wrong</Text>
          <Text style={dynamicStyles.errorText}>{error}</Text>

          {onRetry ? (
            <Pressable
              onPress={onRetry}
              style={({ pressed }) => [
                dynamicStyles.retryBtn,
                pressed && dynamicStyles.pressed,
              ]}
            >
              <Text style={dynamicStyles.retryBtnText}>Retry</Text>
            </Pressable>
          ) : null}
        </View>
      ) : (
        <ScrollView
          style={dynamicStyles.scroll}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            dynamicStyles.content,
            { paddingBottom: insets.bottom + paddingTokens.xl },
          ]}
          keyboardShouldPersistTaps="handled"
        >
          {!!lastUpdatedLabel && (
            <Text style={dynamicStyles.lastUpdated}>
              Last updated: {lastUpdatedLabel}
            </Text>
          )}

          {searchEnabled ? (
            <TextInput
              value={search}
              onChangeText={setSearch}
              placeholder="Search policies"
              appearance="underlined"
              icon={searchIcon}
              containerStyle={dynamicStyles.searchWrap}
            />
          ) : null}

          {filteredItems.map(item => {
            const isExpanded = expandedId === item.id;
            const iconName = mapIconToFA(item.icon);
            const attachment = pickPdfAttachment(item);
            const downloadLabel = attachment?.label ?? 'DOWNLOAD PDF';

            return (
              <View key={item.id} style={dynamicStyles.card}>
                <Pressable
                  onPress={() => toggleExpanded(item.id)}
                  style={({ pressed }) => [
                    dynamicStyles.cardHeader,
                    pressed && dynamicStyles.pressed,
                  ]}
                >
                  <View style={dynamicStyles.cardHeaderLeft}>
                    <View style={dynamicStyles.iconBox}>
                      <FontAwesome
                        name={iconName as any}
                        size={20}
                        color="#135BEC"
                      />
                    </View>

                    <View style={{ flex: 1, minWidth: 0 }}>
                      <Text style={dynamicStyles.cardTitle} numberOfLines={1}>
                        {item.title}
                      </Text>

                      {!!item.summary && !isExpanded ? (
                        <Text
                          style={dynamicStyles.cardSummary}
                          numberOfLines={2}
                        >
                          {item.summary}
                        </Text>
                      ) : null}
                    </View>
                  </View>

                  <FontAwesome
                    name={isExpanded ? 'chevron-up' : 'chevron-down'}
                    size={14}
                    color="#9CA3AF"
                  />
                </Pressable>

                {isExpanded ? (
                  <View style={dynamicStyles.cardBody}>
                    {!!item.summary ? (
                      <Text style={dynamicStyles.cardDescription}>
                        {item.summary}
                      </Text>
                    ) : null}

                    {!!item.expandedContent ? (
                      <Text style={dynamicStyles.cardDescription}>
                        {item.expandedContent}
                      </Text>
                    ) : null}

                    {attachment?.url ? (
                      <Pressable
                        onPress={() => handleDownloadPdf(item)}
                        style={({ pressed }) => [
                          dynamicStyles.downloadLinkWrap,
                          pressed && dynamicStyles.pressed,
                        ]}
                      >
                        <Text
                          style={[
                            dynamicStyles.downloadLink,
                            { color: '#135BEC' },
                          ]}
                        >
                          {downloadLabel}
                        </Text>
                      </Pressable>
                    ) : null}
                  </View>
                ) : null}
              </View>
            );
          })}

          {!!data?.footerNote ? (
            <Text style={dynamicStyles.footer}>{data.footerNote}</Text>
          ) : null}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = (colors: Record<string, string>) =>
  StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: colors['app-bg'],
    },
    scroll: { flex: 1 },
    content: {
      paddingHorizontal: paddingTokens.xl,
      paddingTop: margin.sm,
    },
    centerWrap: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: paddingTokens.xl,
    },
    errorTitle: {
      fontSize: typography.fontSize.lg,
      fontWeight: typography.fontWeight.bold,
      color: colors['app-text-primary'] ?? colors['app-login-title'],
      marginBottom: margin.sm,
    },
    errorText: {
      fontSize: typography.fontSize.sm,
      fontWeight: typography.fontWeight.normal,
      color: colors['app-text-muted'] ?? colors['app-login-subtitle'],
      textAlign: 'center',
      lineHeight: 20,
      marginBottom: margin.lg,
    },
    retryBtn: {
      paddingVertical: paddingTokens.sm,
      paddingHorizontal: paddingTokens.xl,
      borderRadius: borderRadius.lg,
      backgroundColor: colors['app-button-primary-dark'] ?? '#001A4D',
    },
    retryBtnText: {
      fontSize: typography.fontSize.sm,
      fontWeight: typography.fontWeight.semibold,
      color: colors['app-button-text-light'] ?? '#FFFFFF',
    },
    lastUpdated: {
      fontSize: typography.fontSize.sm,
      fontWeight: typography.fontWeight.normal,
      color: colors['app-text-muted'] ?? colors['app-login-subtitle'],
      marginBottom: margin.md,
    },
    searchWrap: {
      marginBottom: margin.lg,
    },
    card: {
      alignSelf: 'stretch',
      backgroundColor: colors['app-bg'] ?? '#FFFFFF',
      borderRadius: borderRadius.xl,
      padding: paddingTokens.lg,
      marginBottom: margin.md,
      ...Platform.select({
        ios: {
          shadowColor: colors.foreground,
          shadowOffset: { width: 0, height: 0 },
          shadowOpacity: 0.08,
          shadowRadius: 5,
        },
        android: { elevation: 3 },
      }),
    },
    cardHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    cardHeaderLeft: {
      flexDirection: 'row',
      alignItems: 'center',
      flex: 1,
      minWidth: 0,
    },
    iconBox: {
      width: 40,
      height: 40,
      borderRadius: 10,
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: margin.md,
    },
    cardTitle: {
      fontSize: typography.fontSize.base,
      fontWeight: typography.fontWeight.semibold,
      color: colors['app-text-primary'] ?? colors['app-login-title'],
    },
    cardSummary: {
      marginTop: 4,
      fontSize: typography.fontSize.sm,
      fontWeight: typography.fontWeight.normal,
      color: colors['app-text-muted'] ?? colors['app-login-subtitle'],
      lineHeight: 20,
    },
    cardBody: {
      marginTop: margin.md,
      paddingTop: margin.md,
      borderTopColor: colors['app-divider'] ?? '#E2E4E8',
    },
    cardDescription: {
      fontSize: typography.fontSize.sm,
      fontWeight: typography.fontWeight.normal,
      color: colors['app-text-muted'] ?? colors['app-login-subtitle'],
      lineHeight: 22,
      marginBottom: margin.md,
    },
    downloadLinkWrap: {
      alignSelf: 'flex-start',
    },
    downloadLink: {
      fontSize: typography.fontSize.sm,
      fontWeight: typography.fontWeight.semibold,
    },
    pressed: { opacity: 0.85 },
    footer: {
      marginTop: margin.lg,
      fontSize: typography.fontSize.xs,
      fontWeight: typography.fontWeight.normal,
      color: '#9CA3AF',
      textAlign: 'center',
      lineHeight: 18,
      paddingHorizontal: margin.sm,
    },
  });
