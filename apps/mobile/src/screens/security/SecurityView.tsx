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

import {
  ArrowForwardIcon,
  BiometricAccessIcon,
  TwoFactorIcon,
} from '@/assets/icons';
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

  const [biometricsEnabled, setBiometricsEnabled] = useState(false);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);

  const switchTrack = useMemo(
    () => ({
      false: colors['app-switch-track'],
      true: colors['app-switch-track'],
    }),
    [colors]
  );

  const onLogoutAllDevices = () => {
    console.log('[Security] Logout all devices pressed');
  };

  return (
    <SafeAreaView
      style={dynamicStyles.safeArea}
      edges={['top', 'left', 'right']}
    >
      <Header title="Security" onBack={() => router.back()} />

      <ScrollView
        contentContainerStyle={[
          dynamicStyles.content,
          { paddingBottom: insets.bottom + paddingTokens.xl },
        ]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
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

            <ArrowForwardIcon
              width={18}
              height={18}
              color={colors['app-text-primary']}
            />
          </View>
        </Pressable>

        <View style={dynamicStyles.card}>
          <View style={dynamicStyles.cardRow}>
            <View style={dynamicStyles.leftRow}>
              <View style={dynamicStyles.iconCircle}>
                <BiometricAccessIcon
                  width={20}
                  height={20}
                  color={colors['app-bg']}
                />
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
              thumbColor={
                biometricsEnabled
                  ? colors['app-switch-thumb-on']
                  : colors['app-switch-thumb-off']
              }
              trackColor={switchTrack}
              ios_backgroundColor={colors['app-switch-track']}
              style={dynamicStyles.switchSm}
            />
          </View>
        </View>

        <View style={dynamicStyles.card}>
          <View style={dynamicStyles.cardRow}>
            <View style={dynamicStyles.leftRow}>
              <View style={dynamicStyles.iconCircle}>
                <TwoFactorIcon
                  width={20}
                  height={20}
                  color={colors['app-bg']}
                />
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
              thumbColor={
                twoFactorEnabled
                  ? colors['app-switch-thumb-on']
                  : colors['app-switch-thumb-off']
              }
              trackColor={switchTrack}
              ios_backgroundColor={colors['app-switch-track']}
              style={dynamicStyles.switchSm}
            />
          </View>
        </View>

        <View style={dynamicStyles.card}>
          <Pressable
            style={({ pressed }) => [
              dynamicStyles.cardPressArea,
              pressed && dynamicStyles.pressed,
            ]}
            onPress={() => console.log('[Security] Active Sessions pressed')}
          >
            <View style={dynamicStyles.cardRow}>
              <View style={dynamicStyles.textCol}>
                <Text style={dynamicStyles.cardTitle}>Active Sessions</Text>
                <Text style={dynamicStyles.cardSubTitle}>
                  Device Currently Logged In
                </Text>
              </View>

              <ArrowForwardIcon
                width={18}
                height={18}
                color={colors['app-text-primary']}
              />
            </View>
          </Pressable>

          <Pressable
            onPress={onLogoutAllDevices}
            style={({ pressed }) => [
              dynamicStyles.logoutAllBtn,
              pressed && dynamicStyles.logoutAllPressed,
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

const styles = (colors: any) =>
  StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: colors['app-bg'],
    },

    content: {
      paddingHorizontal: paddingTokens.xl,
      paddingTop: margin.lg,
      rowGap: margin.lg,
    },

    card: {
      width: '100%',
      borderRadius: borderRadius.lg,
      backgroundColor: colors['app-bg-paper'],
      padding: paddingTokens.xl,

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
      width: 42,
      height: 42,
      borderRadius: 21,
      backgroundColor: colors['app-primary-dark'],
      alignItems: 'center',
      justifyContent: 'center',
    },

    textCol: {
      flex: 1,
      minWidth: 0,
      rowGap: 8,
    },

    cardTitle: {
      fontSize: typography.fontSize.xs,
      fontWeight: typography.fontWeight.medium,
      color: colors['app-text-primary'],
      letterSpacing: -0.5,
    },

    cardSubTitle: {
      fontSize: typography.fontSize.xs,
      fontWeight: typography.fontWeight.regular,
      color: colors['app-text-muted'],
      letterSpacing: -0.5,
    },

    switchSm: {
      transform: [{ scaleX: 0.85 }, { scaleY: 0.85 }],
    },

    logoutAllBtn: {
      marginTop: margin.md,
      alignSelf: 'flex-start',
      paddingVertical: paddingTokens.xs,
      paddingHorizontal: 2,
    },

    logoutAllPressed: { opacity: 0.85 },

    logoutAllText: {
      fontSize: typography.fontSize.xs,
      fontWeight: typography.fontWeight.medium,
      color: colors['app-danger-text'],
      letterSpacing: -0.5,
    },

    lastLoginCard: {
      width: '100%',
      borderRadius: borderRadius.lg,
      backgroundColor: colors['app-last-login-bg'],
      padding: paddingTokens.lg,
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
      color: colors['app-text-primary'],
      letterSpacing: -0.5,
    },
  });
