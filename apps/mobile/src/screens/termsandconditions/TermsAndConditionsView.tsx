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
import {
  borderRadius,
  margin,
  padding as paddingTokens,
  typography,
} from '@glen-raven/ui';
import { useTheme } from '@glen-raven/ui/themes';

const LAST_UPDATED = 'October 24, 2023';
const LEGAL_EMAIL = 'legal@appcompany.com';

interface Props {
  onBack: () => void;
  onPrivacyPolicy?: () => void;
  onCookieSettings?: () => void;
}

const USAGE_ITEMS = [
  'Use the service for any fraudulent or unlawful activities.',
  'Attempt to reverse engineer or decompile the application.',
  'Upload viruses or other malicious code.',
];

export default function TermsAndConditionsView({
  onBack,
  onPrivacyPolicy,
  onCookieSettings,
}: Props) {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const dynamicStyles = styles(colors);

  const accentBlue = colors['tertiary'] ?? colors['app-primary'] ?? '#036FED';
  const summaryBoxBg = '#135BEC0D';
  const checkCircleBg = '#E8EEF7';

  const handleLegalEmail = () => {
    Linking.openURL(`mailto:${LEGAL_EMAIL}`).catch(() => {});
  };

  return (
    <SafeAreaView
      style={dynamicStyles.safeArea}
      edges={['top', 'left', 'right']}
    >
      <Header title="Terms & Conditions" onBack={onBack} />

      <ScrollView
        style={dynamicStyles.scroll}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          dynamicStyles.content,
          { paddingBottom: insets.bottom + paddingTokens.xl },
        ]}
      >
        <Text style={dynamicStyles.lastUpdated}>
          Last updated: {LAST_UPDATED}
        </Text>

        <Text style={dynamicStyles.sectionHeading}>1. Introduction</Text>
        <Text style={dynamicStyles.body}>
          Welcome to our application. By accessing or using our service, you
          agree to be bound by these terms. Please read them carefully as they
          contain important information regarding your legal rights, remedies,
          and obligations.
        </Text>
        <View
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
              Quick Summary
            </Text>
          </View>
          <Text style={dynamicStyles.summaryBody}>
            We value your privacy and aim to provide a safe platform. You must
            be 18+ to use our services and agree not to misuse our tools for
            illegal purposes.
          </Text>
        </View>

        <Text style={dynamicStyles.sectionHeading}>2. Usage Policy</Text>
        <Text style={dynamicStyles.body}>
          You are responsible for your use of the service. You agree to use the
          service only for lawful purposes and in accordance with these terms.
          You must not:
        </Text>
        {USAGE_ITEMS.map((item, index) => (
          <View key={index} style={dynamicStyles.bulletRow}>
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
        ))}

        <Text style={dynamicStyles.sectionHeading}>
          3. Limitation of Liability
        </Text>
        <Text style={dynamicStyles.body}>
          To the maximum extent permitted by law, we shall not be liable for any
          indirect, incidental, special, consequential, or punitive damages, or
          any loss of profits or revenues, whether incurred directly or
          indirectly, or any loss of data, use, goodwill, or other intangible
          losses.
        </Text>

        <Text style={dynamicStyles.sectionHeading}>4. Termination</Text>
        <Text style={dynamicStyles.body}>
          We may terminate or suspend your access to the service immediately,
          without prior notice or liability, for any reason, including if you
          breach these Terms. Upon termination, your right to use the service
          will cease immediately.
        </Text>

        <View style={dynamicStyles.footerCards}>
          <Pressable
            onPress={onPrivacyPolicy}
            style={({ pressed }) => [
              dynamicStyles.footerRow,
              pressed && dynamicStyles.pressed,
            ]}
          >
            <Text style={dynamicStyles.footerRowTitle}>Privacy Policy</Text>
            <FontAwesome
              name="external-link"
              size={16}
              color={colors['app-text-muted'] ?? '#616F89'}
            />
          </Pressable>
          <Pressable
            onPress={onCookieSettings}
            style={({ pressed }) => [
              dynamicStyles.footerRow,
              pressed && dynamicStyles.pressed,
            ]}
          >
            <Text style={dynamicStyles.footerRowTitle}>Cookie Settings</Text>
            <FontAwesome
              name="chevron-right"
              size={14}
              color={colors['app-text-muted'] ?? '#616F89'}
            />
          </Pressable>
        </View>

        <Text style={dynamicStyles.contactText}>
          If you have any questions about these Terms, please contact us at{' '}
          <Text style={dynamicStyles.contactLink} onPress={handleLegalEmail}>
            {LEGAL_EMAIL}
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
