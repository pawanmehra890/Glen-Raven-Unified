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
import { LinearGradient } from 'expo-linear-gradient';

import { Header } from '@/src/components/ui/Header';
import {
  borderRadius,
  margin,
  padding as paddingTokens,
  typography,
} from '@glen-raven/ui';
import { useTheme } from '@glen-raven/ui/themes';

const SUPPORT_EMAIL = 'support@globalapp.com';
const SUPPORT_PHONE = '+1 (800) 123-4567';
const LEGAL_CENTER_URL = 'https://example.com/legal';

interface Props {
  onBack: () => void;
  onComposeEmail?: () => void;
  onCall?: () => void;
  onLegalCenterPress?: () => void;
}

export default function CustomerCareView({
  onBack,
  onComposeEmail,
  onCall,
  onLegalCenterPress,
}: Props) {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const dynamicStyles = styles(colors);

  const handleCompose = () => {
    if (onComposeEmail) {
      onComposeEmail();
      return;
    }
    Linking.openURL(`mailto:${SUPPORT_EMAIL}`).catch(() => {});
  };

  const handleCall = () => {
    if (onCall) {
      onCall();
      return;
    }
    Linking.openURL(`tel:${SUPPORT_PHONE.replace(/\s/g, '')}`).catch(() => {});
  };

  const handleLegalCenter = () => {
    if (onLegalCenterPress) {
      onLegalCenterPress();
      return;
    }
    Linking.openURL(LEGAL_CENTER_URL).catch(() => {});
  };

  const primaryDark = colors['app-button-primary-dark'] ?? '#001A4D';
  const iconLight = colors['app-text-muted'] ?? '#8E99A6';

  return (
    <SafeAreaView
      style={dynamicStyles.safeArea}
      edges={['top', 'left', 'right']}
    >
      <Header title="Customer Care" onBack={onBack} />

      <ScrollView
        style={dynamicStyles.scroll}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          dynamicStyles.content,
          { paddingBottom: insets.bottom + paddingTokens.xl },
        ]}
      >
        <Text style={dynamicStyles.sectionTitle}>Support Hours</Text>
        <View style={dynamicStyles.card}>
          <View style={dynamicStyles.supportRow}>
            <View style={dynamicStyles.iconCircle}>
              <FontAwesome name="clock-o" size={22} color="#111318" />
            </View>
            <View style={dynamicStyles.supportTextCol}>
              <Text style={dynamicStyles.cardTitle}>Monday - Friday</Text>
              <Text style={dynamicStyles.cardSubtext}>9:00 AM - 6:00 PM</Text>
            </View>
          </View>
        </View>

        <Text style={dynamicStyles.sectionTitle}>Contact Methods</Text>

        <View style={dynamicStyles.card}>
          <View style={dynamicStyles.contactCardInner}>
            <View style={dynamicStyles.contactLeft}>
              <Text style={dynamicStyles.cardTitle}>Email Us</Text>
              <Text style={dynamicStyles.cardSubtext}>{SUPPORT_EMAIL}</Text>
              <Pressable
                onPress={handleCompose}
                style={({ pressed }) => [
                  dynamicStyles.composeBtn,
                  pressed && dynamicStyles.pressed,
                ]}
              >
                <Text style={dynamicStyles.composeBtnText}>Compose</Text>
                <FontAwesome name="envelope-o" size={14} color="#FFFFFF" />
              </Pressable>
            </View>
            <LinearGradient
              colors={['#4C669A', '#00012B']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={dynamicStyles.largeIconBox}
            >
              <Text style={[dynamicStyles.largeIconText, { color: iconLight }]}>
                @
              </Text>
            </LinearGradient>
          </View>
        </View>

        <View style={dynamicStyles.card}>
          <View style={dynamicStyles.contactCardInner}>
            <View style={dynamicStyles.contactLeft}>
              <Text style={dynamicStyles.cardTitle}>Call Us</Text>
              <Text style={dynamicStyles.cardSubtext}>{SUPPORT_PHONE}</Text>
              <Pressable
                onPress={handleCall}
                style={({ pressed }) => [
                  dynamicStyles.callNowBtn,
                  pressed && dynamicStyles.pressed,
                ]}
              >
                <Text style={dynamicStyles.callNowBtnText}>Call Now</Text>
                <FontAwesome
                  name="phone"
                  size={14}
                  color={colors['app-text-primary'] ?? '#111318'}
                />
              </Pressable>
            </View>
            <LinearGradient
              colors={['#4C669A', '#00012B']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={dynamicStyles.largeIconBox}
            >
              <FontAwesome name="phone" size={28} color={iconLight} />
            </LinearGradient>
          </View>
        </View>

        <View style={dynamicStyles.footer}>
          <Text style={dynamicStyles.footerText}>
            We usually respond within 24 hours.
          </Text>
          <Text style={dynamicStyles.footerText}>
            For legal inquiries, please visit our{' '}
            <Text style={dynamicStyles.footerLink} onPress={handleLegalCenter}>
              legal center
            </Text>
            .
          </Text>
        </View>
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
    scroll: {
      flex: 1,
    },
    content: {
      paddingHorizontal: paddingTokens.xl,
      paddingTop: margin.lg,
    },
    sectionTitle: {
      fontSize: typography.fontSize.lg,
      fontWeight: typography.fontWeight.bold,
      color: colors['app-text-primary'] ?? colors['app-login-title'],
      marginBottom: margin.md,
      marginTop: margin.sm,
    },
    card: {
      alignSelf: 'stretch',
      backgroundColor: colors['app-bg'] ?? '#FFFFFF',
      borderRadius: borderRadius.xl,
      padding: paddingTokens.lg,
      marginBottom: margin.lg,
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
    supportRow: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    iconCircle: {
      width: 44,
      height: 44,
      borderRadius: 22,
      backgroundColor: '#F0F2F4',
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: margin.md,
    },
    supportTextCol: {
      flex: 1,
    },
    cardTitle: {
      fontSize: typography.fontSize.base,
      fontWeight: typography.fontWeight.semibold,
      color: colors['app-text-primary'] ?? colors['app-login-title'],
    },
    cardSubtext: {
      fontSize: typography.fontSize.sm,
      fontWeight: typography.fontWeight.regular,
      color: colors['app-text-muted'] ?? colors['app-login-subtitle'],
      marginTop: 4,
    },
    contactCardInner: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    contactLeft: {
      flex: 1,
      minWidth: 0,
      marginRight: margin.lg,
    },
    composeBtn: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      marginTop: margin.md,
      paddingVertical: paddingTokens.sm,
      paddingHorizontal: paddingTokens.lg,
      borderRadius: borderRadius.md,
      backgroundColor: colors['app-button-primary-dark'] ?? '#001A4D',
      alignSelf: 'flex-start',
    },
    composeBtnText: {
      fontSize: typography.fontSize.sm,
      fontWeight: typography.fontWeight.semibold,
      color: colors['app-button-text-light'] ?? '#FFFFFF',
    },
    callNowBtn: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      marginTop: margin.md,
      paddingVertical: paddingTokens.sm,
      paddingHorizontal: paddingTokens.lg,
      borderRadius: borderRadius.md,
      backgroundColor: colors['app-switch-track-off'] ?? '#E2E4E8',
      alignSelf: 'flex-start',
    },
    callNowBtnText: {
      fontSize: typography.fontSize.sm,
      fontWeight: typography.fontWeight.semibold,
      color: colors['app-text-primary'] ?? colors['app-login-title'],
    },
    largeIconBox: {
      width: 64,
      height: 64,
      borderRadius: 12,
      justifyContent: 'center',
      alignItems: 'center',
    },
    largeIconText: {
      fontSize: 28,
      fontWeight: typography.fontWeight.regular,
    },
    pressed: { opacity: 0.85 },
    footer: {
      marginTop: margin.lg,
      alignItems: 'center',
      paddingHorizontal: margin.md,
    },
    footerText: {
      fontSize: typography.fontSize.xs,
      fontWeight: typography.fontWeight.regular,
      color: colors['app-text-muted'] ?? colors['app-login-subtitle'],
      textAlign: 'center',
      marginBottom: 4,
    },
    footerLink: {
      fontWeight: typography.fontWeight.semibold,
      color: colors['app-text-primary'] ?? colors['app-login-title'],
      textDecorationLine: 'underline',
    },
  });
