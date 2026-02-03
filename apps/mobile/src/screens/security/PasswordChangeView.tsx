import React, { useMemo, useState } from 'react';
import { useRouter } from 'expo-router';
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import { Header } from '@/src/components/ui/Header';

import {
  borderRadius,
  margin,
  padding as paddingTokens,
  typography,
} from '@glen-raven/ui';
import { useTheme } from '@glen-raven/ui/themes';

type Props = {
  onBack?: () => void;
  password: string;
  onChangePassword: (val: string) => void;
  onSubmit?: () => void;
};

export default function PasswordChangeView({
  onBack,
  password,
  onChangePassword,
  onSubmit,
}: Props) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const dynamicStyles = styles(colors);

  const [focused, setFocused] = useState(false);
  const [secure, setSecure] = useState(true);

  const trimmed = useMemo(() => String(password || '').trim(), [password]);
  const showError = useMemo(() => trimmed.length === 0, [trimmed]);
  const canSubmit = useMemo(() => trimmed.length > 0, [trimmed]);

  const back = () => {
    if (onBack) return onBack();
    router.back();
  };

  return (
    <SafeAreaView
      style={dynamicStyles.safeArea}
      edges={['top', 'left', 'right']}
    >
      <Header title="Security" onBack={back} />

      <ScrollView
        contentContainerStyle={[
          dynamicStyles.content,
          { paddingBottom: insets.bottom + paddingTokens.xl },
        ]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={dynamicStyles.card}>
          <Text style={dynamicStyles.label}>Password</Text>

          {showError ? (
            <Text style={dynamicStyles.requiredText}>Required*</Text>
          ) : null}

          <View
            style={[
              dynamicStyles.inputBox,
              focused && dynamicStyles.inputBoxFocused,
              showError && dynamicStyles.inputBoxError,
            ]}
          >
            <TextInput
              value={password}
              onChangeText={onChangePassword}
              placeholder="Enter password"
              placeholderTextColor={colors['app-text-muted']}
              secureTextEntry={secure}
              autoCapitalize="none"
              autoCorrect={false}
              style={dynamicStyles.inputField}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              returnKeyType="done"
              onSubmitEditing={() => {
                if (canSubmit) onSubmit?.();
              }}
            />

            <Pressable
              onPress={() => setSecure(p => !p)}
              hitSlop={10}
              style={({ pressed }) => [
                dynamicStyles.eyeBtn,
                pressed && dynamicStyles.eyePressed,
              ]}
            >
              <Ionicons
                name={secure ? 'eye-off-outline' : 'eye-outline'}
                size={20}
                color={colors['app-icon-default']}
              />
            </Pressable>
          </View>
        </View>

        <Pressable
          onPress={canSubmit ? onSubmit : undefined}
          style={({ pressed }) => [
            dynamicStyles.submitBtn,
            !canSubmit && dynamicStyles.submitDisabled,
            pressed && canSubmit && dynamicStyles.submitPressed,
          ]}
        >
          <Text style={dynamicStyles.submitText}>Change Password</Text>
        </Pressable>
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

    label: {
      fontSize: typography.fontSize.xs,
      fontWeight: typography.fontWeight.medium,
      color: colors['app-label-muted'],
    },

    requiredText: {
      marginTop: margin.sm,
      fontSize: typography.fontSize.xs,
      fontWeight: typography.fontWeight.regular,
      color: colors['app-danger-text'],
      marginLeft: 2,
    },

    inputBox: {
      marginTop: margin.sm,
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: paddingTokens.md,
      paddingHorizontal: paddingTokens.xl,
      height: 48,
      width: '100%',
      backgroundColor: colors['app-input-bg'],
      borderWidth: 0.6,
      borderColor: colors['app-border-subtle'],
      borderRadius: borderRadius.xl,
      ...Platform.select({
        ios: {
          shadowColor: colors.foreground,
          shadowOffset: { width: 0, height: 0 },
          shadowOpacity: 0.16,
          shadowRadius: 1,
        },
        android: { elevation: 1 },
      }),
    },

    inputBoxFocused: { borderColor: colors['app-input-border-focus'] },
    inputBoxError: { borderColor: colors['app-danger-text'] },

    inputField: {
      flex: 1,
      fontSize: typography.fontSize.base,
      color: colors['app-text-primary'],
      paddingVertical: 0,
      paddingRight: 8,
    },

    eyeBtn: {
      width: 32,
      height: 32,
      borderRadius: borderRadius.lg,
      alignItems: 'center',
      justifyContent: 'center',
    },

    eyePressed: { opacity: 0.75 },

    submitBtn: {
      marginTop: margin.lg,
      alignSelf: 'stretch',
      height: 48,
      borderRadius: borderRadius.xl,
      backgroundColor: colors['app-primary-dark'],
      alignItems: 'center',
      justifyContent: 'center',
    },

    submitPressed: { opacity: 0.9 },
    submitDisabled: { opacity: 0.35 },

    submitText: {
      fontSize: typography.fontSize.base,
      fontWeight: typography.fontWeight.medium,
      color: colors['app-bg'],
    },
  });
