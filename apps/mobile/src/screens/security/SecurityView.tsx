import React, { useMemo, useState } from 'react';
import { useRouter } from 'expo-router';
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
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

type Props = {
  onChangePassword: () => void;
};

export default function SecurityView({ onChangePassword }: Props) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const dynamicStyles = styles(colors);

  const [biometricsEnabled, setBiometricsEnabled] = useState(true);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);

  const switchTrack = useMemo(
    () => ({
      false: colors['app-switch-track-off'] ?? '#E2E4E8',
      true: colors['app-switch-track-on'] ?? colors['app-button-primary-dark'] ?? '#001A4D',
    }),
    [colors]
  );
  const switchThumbColor = '#FFFFFF';

  const onLogoutAllDevices = () => {
    console.log('[Security] Logout all devices pressed');
  };

  const handleBack = () => {
    router.replace('/profile');
  };

  return (
    <SafeAreaView
      style={dynamicStyles.safeArea}
      edges={['top', 'left', 'right']}
    >
      <Header title="Security" onBack={handleBack} />

      <ScrollView
        style={dynamicStyles.scroll}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          dynamicStyles.content,
          { paddingBottom: insets.bottom + paddingTokens.xl },
        ]}
      >
        <Pressable
          onPress={onChangePassword}
          style={({ pressed }) => [
            dynamicStyles.card,
            pressed && dynamicStyles.pressed,
          ]}
        >
          <View style={dynamicStyles.cardRow}>
            <View style={dynamicStyles.textCol}>
              <Text style={dynamicStyles.cardTitle}>Change Password</Text>
              <Text style={dynamicStyles.cardSubTitle}>
                Update your account password
              </Text>
            </View>
            <FontAwesome
              name="chevron-right"
              size={14}
              color={colors['app-text-primary'] ?? colors['app-login-title']}
            />
          </View>
        </Pressable>

        <View style={dynamicStyles.card}>
          <View style={dynamicStyles.cardRow}>
            <View style={dynamicStyles.leftRow}>
              <View style={dynamicStyles.iconCircle}>
                <FontAwesome name="fingerprint" size={20} color="#111318" />
              </View>
              <View style={dynamicStyles.textCol}>
                <Text style={dynamicStyles.cardTitle}>Enable Biometrics</Text>
                <Text style={dynamicStyles.cardSubTitle}>
                  Use Face ID, Touch ID for quick login
                </Text>
              </View>
            </View>
            <Switch
              value={biometricsEnabled}
              onValueChange={setBiometricsEnabled}
              thumbColor={switchThumbColor}
              trackColor={switchTrack}
              ios_backgroundColor={switchTrack.false}
              style={dynamicStyles.switchSm}
            />
          </View>
        </View>

        <View style={dynamicStyles.card}>
          <View style={dynamicStyles.cardRow}>
            <View style={dynamicStyles.leftRow}>
              <View style={dynamicStyles.iconCircle}>
                <FontAwesome name="shield" size={20} color="#111318" />
              </View>
              <View style={dynamicStyles.textCol}>
                <Text style={dynamicStyles.cardTitle}>
                  Two Factor Authentication
                </Text>
                <Text style={dynamicStyles.cardSubTitle}>
                  Add an extra layer of protection
                </Text>
              </View>
            </View>
            <Switch
              value={twoFactorEnabled}
              onValueChange={setTwoFactorEnabled}
              thumbColor={switchThumbColor}
              trackColor={switchTrack}
              ios_backgroundColor={switchTrack.false}
              style={dynamicStyles.switchSm}
            />
          </View>
        </View>

        <View style={dynamicStyles.card}>
          <Pressable
            onPress={() => console.log('[Security] Active Sessions pressed')}
            style={({ pressed }) => [
              dynamicStyles.cardPressArea,
              pressed && dynamicStyles.pressed,
            ]}
          >
            <View style={dynamicStyles.cardRow}>
              <View style={dynamicStyles.textCol}>
                <Text style={dynamicStyles.cardTitle}>Active Sessions</Text>
                <Text style={dynamicStyles.cardSubTitle}>
                  Device Currently Logged In
                </Text>
              </View>
              <FontAwesome
                name="chevron-right"
                size={14}
                color={colors['app-text-primary'] ?? colors['app-login-title']}
              />
            </View>
          </Pressable>
          <Pressable
            onPress={onLogoutAllDevices}
            style={({ pressed }) => [
              dynamicStyles.logoutAllBtn,
              pressed && dynamicStyles.pressed,
            ]}
          >
            <Text style={dynamicStyles.logoutAllText}>Logout all devices</Text>
          </Pressable>
        </View>

        <View style={dynamicStyles.lastLoginCard}>
          <Text style={dynamicStyles.lastLoginLabel}>Last Login</Text>
          <Text style={dynamicStyles.lastLoginValue}>
            Today, 5:45 PM via iPhone 16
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
    card: {
      alignSelf: 'stretch',
      backgroundColor: colors['app-bg'],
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
    cardPressArea: {},
    pressed: { opacity: 0.85 },
    cardRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      columnGap: 12,
    },
    leftRow: {
      flexDirection: 'row',
      alignItems: 'center',
      columnGap: 12,
      flex: 1,
      minWidth: 0,
    },
    iconCircle: {
      width: 40,
      height: 40,
      borderRadius: 10,
      backgroundColor: '#F0F2F4',
      justifyContent: 'center',
      alignItems: 'center',
    },
    textCol: {
      flex: 1,
      minWidth: 0,
      rowGap: 8,
    },
    cardTitle: {
      fontSize: typography.fontSize.xs,
      fontWeight: typography.fontWeight.medium,
      color: colors['app-text-primary'] ?? colors['app-login-title'],
      letterSpacing: -0.5,
    },
    cardSubTitle: {
      fontSize: typography.fontSize.xs,
      fontWeight: typography.fontWeight.regular,
      color: colors['app-text-muted'] ?? colors['app-login-subtitle'],
      letterSpacing: -0.5,
    },
    switchSm: {
      transform: [{ scaleX: 0.85 }, { scaleY: 0.85 }],
    },
    logoutAllBtn: {
      marginTop: margin.md,
      paddingVertical: paddingTokens.xs,
      paddingHorizontal: 2,
    },
    lastLoginCard: {
      width: '100%',
      borderRadius: borderRadius.lg,
      backgroundColor: colors['app-last-login-bg'] ?? '#E6E6E6',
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
    logoutAllText: {
      fontSize: typography.fontSize.xs,
      fontWeight: typography.fontWeight.medium,
      color: colors['app-danger-text'] ?? '#E11C3F',
      letterSpacing: -0.5,
    },
    lastLoginLabel: {
      fontSize: typography.fontSize.xs,
      fontWeight: typography.fontWeight.regular,
      color: colors['app-text-muted'],
      letterSpacing: -0.5,
    },
    lastLoginValue: {
      marginTop: margin.sm,
      fontSize: typography.fontSize.xs,
      fontWeight: typography.fontWeight.medium,
      color: colors['app-text-primary'] ?? colors['app-login-title'],
      letterSpacing: -0.5,
    },
  });
