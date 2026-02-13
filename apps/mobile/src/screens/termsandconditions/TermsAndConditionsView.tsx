import {
  Linking,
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
import {
  borderRadius,
  margin,
  padding as paddingTokens,
  typography,
} from '@glen-raven/ui';
import { useTheme } from '@glen-raven/ui/themes';

import type { TermsAndConditionsResponse } from '@glen-raven/shared';
// If needed (if barrel export not ready):
// import type { TermsAndConditionsResponse } from '@glen-raven/shared/src/types/profile';

type Section = TermsAndConditionsResponse['sections'][number];
type LinkItem = NonNullable<TermsAndConditionsResponse['links']>[number];

interface Props {
  onBack: () => void;

  title: string;
  lastUpdatedText: string;

  sections: Section[];
  links?: LinkItem[];
  supportEmail?: string;
}

export default function TermsAndConditionsView({
  onBack,
  title,
  lastUpdatedText,
  sections,
  links,
  supportEmail,
}: Props) {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const dynamicStyles = styles(colors);

  const accentBlue = colors['tertiary'] ?? colors['app-primary'] ?? '#036FED';
  const summaryBoxBg = '#135BEC0D';
  const checkCircleBg = '#E8EEF7';

  const email = supportEmail || 'legal@appcompany.com';

  const openMail = () => {
    Linking.openURL(`mailto:${email}`).catch(() => {});
  };

  const openDeeplink = (deeplink?: string) => {
    if (!deeplink) return;
    Linking.openURL(deeplink).catch(() => {});
  };

  const renderBullets = (bulletItems?: string[]) => {
    if (!bulletItems?.length) return null;

    return bulletItems.map((item, index) => (
      <View key={`${item}-${index}`} style={dynamicStyles.bulletRow}>
        <View
          style={[
            dynamicStyles.checkCircle,
            { backgroundColor: checkCircleBg },
          ]}
        >
          <FontAwesome name="check" size={12} color={accentBlue} />
        </View>
        <Text style={dynamicStyles.bulletText}>{item}</Text>
      </View>
    ));
  };

  const renderSection = (section: Section) => {
    // Callout section (Quick Summary)
    if (section.type === 'callout') {
      return (
        <View
          key={section.id}
          style={[dynamicStyles.summaryBox, { backgroundColor: summaryBoxBg }]}
        >
          <View style={dynamicStyles.summaryHeader}>
            <View
              style={[
                dynamicStyles.infoIconWrap,
                { backgroundColor: '#135BEC' },
              ]}
            >
              <FontAwesome name="info" size={14} color="#FFFFFF" />
            </View>
            <Text style={[dynamicStyles.summaryTitle, { color: '#135BEC' }]}>
              {section.heading}
            </Text>
          </View>

          <Text style={dynamicStyles.summaryBody}>{section.content}</Text>
        </View>
      );
    }

    // Normal section
    return (
      <View key={section.id}>
        <Text style={dynamicStyles.sectionHeading}>{section.heading}</Text>
        <Text style={dynamicStyles.body}>{section.content}</Text>
        {renderBullets(section.bullets)}
      </View>
    );
  };

  const renderLinks = () => {
    if (!links?.length) return null;

    return (
      <View style={dynamicStyles.footerCards}>
        {links.map((item, idx) => {
          const label = item.label ?? `Link ${idx + 1}`;
          const deeplink = item.action?.deeplink;

          const isPrivacy = label.toLowerCase().includes('privacy');
          const iconName = isPrivacy ? 'external-link' : 'chevron-right';
          const iconSize = isPrivacy ? 16 : 14;

          return (
            <Pressable
              key={`${label}-${idx}`}
              onPress={() => openDeeplink(deeplink)}
              style={({ pressed }) => [
                dynamicStyles.footerRow,
                pressed && dynamicStyles.pressed,
              ]}
            >
              <Text style={dynamicStyles.footerRowTitle}>{label}</Text>
              <FontAwesome
                name={iconName as any}
                size={iconSize}
                color={colors['app-text-muted'] ?? '#616F89'}
              />
            </Pressable>
          );
        })}
      </View>
    );
  };

  return (
    <SafeAreaView
      style={dynamicStyles.safeArea}
      edges={['top', 'left', 'right']}
    >
      <Header title={title || 'Terms & Conditions'} onBack={onBack} />

      <ScrollView
        style={dynamicStyles.scroll}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          dynamicStyles.content,
          { paddingBottom: insets.bottom + paddingTokens.xl },
        ]}
      >
        {!!lastUpdatedText && (
          <Text style={dynamicStyles.lastUpdated}>
            Last updated: {lastUpdatedText}
          </Text>
        )}

        {sections?.length ? (
          sections.map(renderSection)
        ) : (
          <Text style={dynamicStyles.body}>
            No Terms & Conditions available.
          </Text>
        )}

        {renderLinks()}

        <Text style={dynamicStyles.contactText}>
          If you have any questions about these Terms, please contact us at{' '}
          <Text style={dynamicStyles.contactLink} onPress={openMail}>
            {email}
          </Text>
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
      color: '#4C669A',
      marginBottom: margin.lg,
    },

    sectionHeading: {
      fontSize: typography.fontSize.xl,
      fontWeight: typography.fontWeight.bold,
      color: colors['app-text-primary'] ?? colors['app-login-title'],
      marginBottom: margin.sm,
      marginTop: margin.md,
    },
    body: {
      fontSize: typography.fontSize.sm,
      fontWeight: typography.fontWeight.normal,
      color: '#0D121B',
      lineHeight: 22,
      marginBottom: margin.md,
    },

    summaryBox: {
      borderRadius: borderRadius.lg,
      padding: paddingTokens.lg,
      marginBottom: margin.lg,
      borderWidth: 1,
      borderColor: '#135BEC33',
    },
    summaryHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: margin.sm,
    },
    infoIconWrap: {
      width: 22,
      height: 22,
      borderRadius: 11,
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: margin.sm,
    },
    summaryTitle: {
      fontSize: typography.fontSize.sm,
      fontWeight: typography.fontWeight.semibold,
    },
    summaryBody: {
      fontSize: typography.fontSize.sm,
      fontWeight: typography.fontWeight.normal,
      color: '#0D121B',
      lineHeight: 22,
    },

    bulletRow: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      marginBottom: margin.sm,
    },
    checkCircle: {
      width: 22,
      height: 22,
      borderRadius: 11,
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: margin.sm,
      marginTop: 2,
    },
    bulletText: {
      flex: 1,
      fontSize: typography.fontSize.sm,
      fontWeight: typography.fontWeight.normal,
      color: colors['app-text-primary'] ?? colors['app-login-title'],
      lineHeight: 22,
    },

    footerCards: {
      marginTop: margin.xl,
      gap: margin.sm,
    },
    footerRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      backgroundColor: '#F9FAFB',
      borderRadius: borderRadius.lg,
      paddingVertical: paddingTokens.lg,
      paddingHorizontal: paddingTokens.xl,
    },
    footerRowTitle: {
      fontSize: typography.fontSize.base,
      fontWeight: typography.fontWeight.medium,
      color: '#0D121B',
    },

    pressed: { opacity: 0.85 },

    contactText: {
      marginTop: margin.xl,
      fontSize: typography.fontSize.xs,
      textAlign: 'center',
      fontWeight: typography.fontWeight.normal,
      color: colors['app-text-muted'] ?? colors['app-login-subtitle'],
      lineHeight: 20,
    },
    contactLink: {
      color: '#135BEC',
      fontWeight: typography.fontWeight.medium,
    },
  });
