import React, { useMemo, useState } from 'react';
import {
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

const LAST_UPDATED = 'October 24, 2023';

export type PolicyItem = {
  id: string;
  title: string;
  icon: 'shield' | 'reply' | 'lock' | 'file-alt';
  description: string;
  pdfUrl?: string;
};

const POLICIES: PolicyItem[] = [
  {
    id: 'privacy',
    title: 'Privacy Policy',
    icon: 'shield',
    description:
      'We are committed to protecting your personal information. This policy describes how we collect, use, and safeguard your data when you use our application. We do not sell your information to third parties and we use industry-standard security measures to keep your data safe.',
    pdfUrl: 'https://example.com/policies/privacy.pdf',
  },
  {
    id: 'refund',
    title: 'Refund Policy',
    icon: 'reply',
    description:
      'You may request a full refund within 30 days of purchase if you are not satisfied with our services. Refunds are processed within 5–10 business days to your original payment method. Contact support for assistance.',
    pdfUrl: 'https://example.com/policies/refund.pdf',
  },
  {
    id: 'security',
    title: 'Security Policy',
    icon: 'lock',
    description:
      'We implement technical and organizational measures to protect your data against unauthorized access, alteration, or destruction. This includes encryption, access controls, and regular security assessments.',
    pdfUrl: 'https://example.com/policies/security.pdf',
  },
  {
    id: 'terms',
    title: 'Terms of Service',
    icon: 'file-alt',
    description:
      'By using our application you agree to these terms. We reserve the right to update them and will notify you of material changes. Continued use after changes constitutes acceptance.',
    pdfUrl: 'https://example.com/policies/terms.pdf',
  },
];

interface Props {
  onBack: () => void;
  onDownloadPdf?: (policy: PolicyItem) => void;
}

const ICON_MAP: Record<PolicyItem['icon'], string> = {
  shield: 'shield',
  reply: 'reply',
  lock: 'lock',
  'file-alt': 'file-alt',
};

export default function PoliciesView({ onBack, onDownloadPdf }: Props) {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const dynamicStyles = styles(colors);

  const [search, setSearch] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>('privacy');

  const accentBlue = colors['tertiary'] ?? colors['app-primary'] ?? '#036FED';

  const filteredPolicies = useMemo(() => {
    if (!search.trim()) return POLICIES;
    const q = search.trim().toLowerCase();
    return POLICIES.filter(
      p =>
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    );
  }, [search]);

  const toggleExpanded = (id: string) => {
    setExpandedId(prev => (prev === id ? null : id));
  };

  const handleDownloadPdf = (policy: PolicyItem) => {
    if (onDownloadPdf) {
      onDownloadPdf(policy);
      return;
    }
    if (policy.pdfUrl) {
      Linking.openURL(policy.pdfUrl).catch(() => {});
    }
  };

  const searchIcon = <FontAwesome name="search" size={18} color="#000000" />;

  return (
    <SafeAreaView
      style={dynamicStyles.safeArea}
      edges={['top', 'left', 'right']}
    >
      <Header title="Policies" onBack={onBack} />

      <ScrollView
        style={dynamicStyles.scroll}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          dynamicStyles.content,
          { paddingBottom: insets.bottom + paddingTokens.xl },
        ]}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={dynamicStyles.lastUpdated}>
          Last updated: {LAST_UPDATED}
        </Text>

        <TextInput
          value={search}
          onChangeText={setSearch}
          placeholder="Search policies"
          appearance="underlined"
          icon={searchIcon}
          containerStyle={dynamicStyles.searchWrap}
        />

        {filteredPolicies.map(policy => {
          const isExpanded = expandedId === policy.id;
          const iconName = ICON_MAP[policy.icon];
          return (
            <View key={policy.id} style={dynamicStyles.card}>
              <Pressable
                onPress={() => toggleExpanded(policy.id)}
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
                  <Text style={dynamicStyles.cardTitle} numberOfLines={1}>
                    {policy.title}
                  </Text>
                </View>
                <FontAwesome
                  name={isExpanded ? 'chevron-up' : 'chevron-down'}
                  size={14}
                  color="#9CA3AF"
                />
              </Pressable>
              {isExpanded && (
                <View style={dynamicStyles.cardBody}>
                  <Text style={dynamicStyles.cardDescription}>
                    {policy.description}
                  </Text>
                  <Pressable
                    onPress={() => handleDownloadPdf(policy)}
                    style={({ pressed }) => [
                      dynamicStyles.downloadLinkWrap,
                      pressed && dynamicStyles.pressed,
                    ]}
                  >
                    <Text
                      style={[dynamicStyles.downloadLink, { color: '#135BEC' }]}
                    >
                      DOWNLOAD PDF
                    </Text>
                  </Pressable>
                </View>
              )}
            </View>
          );
        })}

        <Text style={dynamicStyles.footer}>
          These policies are subject to change. We will notify you of any
          significant updates via email or app notification.
        </Text>
      </ScrollView>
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
      flex: 1,
      fontSize: typography.fontSize.base,
      fontWeight: typography.fontWeight.semibold,
      color: colors['app-text-primary'] ?? colors['app-login-title'],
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
