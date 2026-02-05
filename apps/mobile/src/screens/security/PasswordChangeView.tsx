import React from 'react';
import { useRouter } from 'expo-router';
import { Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

import { Header } from '@/src/components/ui/Header';
import { TextInput } from '@/src/components/ui/TextInput';
import { Button } from '@/src/components/ui/Button';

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

  const back = () => {
    if (onBack) return onBack();
    router.replace('/security');
  };

  const handleSubmit = () => {
    if (password && password.trim().length > 0) {
      onSubmit?.();
    }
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
          <View style={dynamicStyles.inputContainer}>
            <TextInput
              value={password}
              onChangeText={onChangePassword}
              placeholder="Enter password"
              secureTextEntry={true}
              appearance="filled"
              eyeIconColor="#000000"
              containerStyle={dynamicStyles.inputWrapper}
            />
          </View>
        </View>

        <Button
          title="Change Password"
          onPress={handleSubmit}
          variant="primarySolid"
          fullWidth={true}
          disabled={!password || password.trim().length === 0}
          containerStyle={dynamicStyles.submitButton}
        />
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
      borderRadius: borderRadius.xl,
      backgroundColor: '#FFFFFF',
      padding: paddingTokens.xl,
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
    label: {
      fontSize: typography.fontSize.sm,
      fontWeight: typography.fontWeight.medium,
      color: colors['app-text-primary'] ?? colors['app-login-title'],
      marginBottom: margin.md,
    },
    inputContainer: {
      width: '100%',
    },
    inputWrapper: {
      marginTop: 0,
    },
    submitButton: {
      marginTop: margin.md,
    },
  });
