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

// ✅ Preferred (if exported from shared index)
import type { CustomerCareDetailsResponse } from '@glen-raven/shared';

// ❗ If above import fails, use deep import (uncomment)
// import type { CustomerCareDetailsResponse } from '@glen-raven/shared/src/types/profile';

interface Props {
  onBack: () => void;
  data: CustomerCareDetailsResponse;

  onLegalCenterPress?: () => void; // optional override
}

function formatUpdatedAt(iso: string) {
  if (!iso) return '';
  const dt = new Date(iso);
  if (Number.isNaN(dt.getTime())) return iso;

  try {
    return dt.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  } catch {
    return iso;
  }
}

export default function CustomerCareView({
  onBack,
  data,
  onLegalCenterPress,
}: Props) {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const dynamicStyles = styles(colors);

  const iconLight = colors['app-text-muted'] ?? '#8E99A6';

  const openDeeplink = (deeplink?: string) => {
    if (!deeplink) return;
    Linking.openURL(deeplink).catch(() => {});
  };

  const supportHours = data?.supportHours ?? [];
  const contactMethods = data?.contactMethods ?? [];

  // Footer note: API doesn’t provide a URL for “legal center”.
  // If you want a deep link here, backend must send it OR you pass onLegalCenterPress.
  const footerNote = data?.footerNote ?? '';
  const updatedText = formatUpdatedAt(data?.updatedAt);

  const renderFooterNote = () => {
    if (!footerNote) return null;

    // If text contains "legal center", make that phrase clickable only when handler exists.
    const lower = footerNote.toLowerCase();
    const key = 'legal center';
    const idx = lower.indexOf(key);

    if (idx === -1 || !onLegalCenterPress) {
      // plain footer
      // split into 2 lines if it has multiple sentences for nicer UI
      const parts = footerNote.split('. ').filter(Boolean);
      return (
        <>
          {parts.map((p, i) => (
            <Text key={i} style={dynamicStyles.footerText}>
              {p.trim().endsWith('.') ? p.trim() : `${p.trim()}.`}
            </Text>
          ))}
        </>
      );
    }

    const before = footerNote.slice(0, idx);
    const center = footerNote.slice(idx, idx + key.length);
    const after = footerNote.slice(idx + key.length);

    return (
      <Text style={dynamicStyles.footerText}>
        {before}
        <Text style={dynamicStyles.footerLink} onPress={onLegalCenterPress}>
          {center}
        </Text>
        {after}
      </Text>
    );
  };

  const renderSupportHours = () => {
    if (!supportHours.length) {
      return (
        <View style={dynamicStyles.card}>
          <Text style={dynamicStyles.cardSubtext}>
            Support hours not available.
          </Text>
        </View>
      );
    }

    return (
      <View style={dynamicStyles.card}>
        {supportHours.map((row, idx) => (
          <View
            key={`${row.days}-${idx}`}
            style={[
              dynamicStyles.supportRow,
              idx !== supportHours.length - 1 && { marginBottom: margin.md },
            ]}
          >
            <View style={dynamicStyles.iconCircle}>
              <FontAwesome name="clock-o" size={22} color="#111318" />
            </View>
            <View style={dynamicStyles.supportTextCol}>
              <Text style={dynamicStyles.cardTitle}>{row.days}</Text>
              <Text style={dynamicStyles.cardSubtext}>{row.time}</Text>
            </View>
          </View>
        ))}
      </View>
    );
  };

  const renderContactCard = (
    item: CustomerCareDetailsResponse['contactMethods'][number]
  ) => {
    const type = (item?.type ?? '').toUpperCase();
    const isEmail = type === 'EMAIL';
    const isPhone = type === 'PHONE';

    const handlePress = () => openDeeplink(item?.action?.deeplink);

    return (
      <View key={`${item.label}-${item.value}`} style={dynamicStyles.card}>
        <View style={dynamicStyles.contactCardInner}>
          <View style={dynamicStyles.contactLeft}>
            <Text style={dynamicStyles.cardTitle}>{item.label}</Text>
            <Text style={dynamicStyles.cardSubtext}>{item.value}</Text>

            <Pressable
              onPress={handlePress}
              style={({ pressed }) => [
                isEmail ? dynamicStyles.composeBtn : dynamicStyles.callNowBtn,
                pressed && dynamicStyles.pressed,
              ]}
            >
              <Text
                style={
                  isEmail
                    ? dynamicStyles.composeBtnText
                    : dynamicStyles.callNowBtnText
                }
              >
                {item.ctaText}
              </Text>

              {isEmail ? (
                <FontAwesome name="envelope-o" size={14} color="#FFFFFF" />
              ) : (
                <FontAwesome
                  name="phone"
                  size={14}
                  color={colors['app-text-primary'] ?? '#111318'}
                />
              )}
            </Pressable>
          </View>

          <LinearGradient
            colors={['#4C669A', '#00012B']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={dynamicStyles.largeIconBox}
          >
            {isEmail ? (
              <Text style={[dynamicStyles.largeIconText, { color: iconLight }]}>
                @
              </Text>
            ) : isPhone ? (
              <FontAwesome name="phone" size={28} color={iconLight} />
            ) : (
              <FontAwesome name="info-circle" size={28} color={iconLight} />
            )}
          </LinearGradient>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView
      style={dynamicStyles.safeArea}
      edges={['top', 'left', 'right']}
    >
      <Header title={data?.title || 'Customer Care'} onBack={onBack} />

      <ScrollView
        style={dynamicStyles.scroll}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          dynamicStyles.content,
          { paddingBottom: insets.bottom + paddingTokens.xl },
        ]}
      >
        {!!updatedText && (
          <Text style={dynamicStyles.updatedAt}>Updated: {updatedText}</Text>
        )}

        <Text style={dynamicStyles.sectionTitle}>Support Hours</Text>
        {renderSupportHours()}

        <Text style={dynamicStyles.sectionTitle}>Contact Methods</Text>

        {contactMethods.length ? (
          contactMethods.map(renderContactCard)
        ) : (
          <View style={dynamicStyles.card}>
            <Text style={dynamicStyles.cardSubtext}>
              No contact methods available.
            </Text>
          </View>
        )}

        <View style={dynamicStyles.footer}>{renderFooterNote()}</View>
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

    updatedAt: {
      fontSize: typography.fontSize.sm,
      fontWeight: typography.fontWeight.normal,
      color: '#4C669A',
      marginBottom: margin.lg,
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
      lineHeight: 18,
    },
    footerLink: {
      fontWeight: typography.fontWeight.semibold,
      color: colors['app-text-primary'] ?? colors['app-login-title'],
      textDecorationLine: 'underline',
    },
  });
