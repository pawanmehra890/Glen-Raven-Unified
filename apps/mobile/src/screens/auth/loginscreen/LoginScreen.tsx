import { FaceIcon, LogoIcon, Profile, Password } from '@/assets/icons';
import {
  BIOMETRIC_CREDENTIALS_KEY,
  BIOMETRIC_ENABLED_KEY,
  type BiometricStoredCredentials,
} from '@/src/constants/biometric';
import { Button } from '@/src/components/ui/Button';
import { CheckBox } from '@/src/components/ui/CheckBox';
import { TextInput } from '@/src/components/ui/TextInput';
import {
  getBiometricButtonLabel,
  handleBiometricAuthentication,
} from '@/src/utils/biometric';
import { useTheme } from '@glen-raven/ui/themes';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useMobileLogin, useAuthStore } from '@glen-raven/shared';
import type { MobileLoginResponse } from '@glen-raven/shared';
import type { MobileLoginFormData } from '@glen-raven/shared';
import { borderRadius, typography, padding, margin } from '@glen-raven/ui';
import React, { useCallback, useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Controller, useWatch } from 'react-hook-form';
import { useRouter } from 'expo-router';

const { fontSize, fontWeight } = typography;

export const LoginScreen: React.FC = () => {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [biometricEnabled, setBiometricEnabled] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(BIOMETRIC_ENABLED_KEY).then((value: string | null) => {
      setBiometricEnabled(value === 'true');
    });
  }, []);

  const {
    control,
    handleSubmit,
    errors,
    isSubmitting,
    setValue,
    rememberMeValue,
  } = useMobileLogin({
    onSuccess: async (
      response: MobileLoginResponse,
      variables: MobileLoginFormData
    ) => {
      console.log('Login Success:', response);
      await AsyncStorage.setItem(
        'MOBILE_AUTH_RESPONSE',
        JSON.stringify(response)
      );
      useAuthStore.getState().setGuest(false);
      await AsyncStorage.setItem(
        BIOMETRIC_CREDENTIALS_KEY,
        JSON.stringify({
          logonId: variables.logonId,
          logonPassword: variables.logonPassword,
        } as BiometricStoredCredentials)
      );
      await AsyncStorage.setItem(BIOMETRIC_ENABLED_KEY, 'true');
      router.replace({ pathname: '/(tabs)/home' as any });
    },
    onError: error => {
      console.error('Login Error:', error);
      const errorMessage =
        error instanceof Error
          ? error.message
          : 'Login failed. Please try again.';

      console.error('Login errorMessage:', errorMessage);
    },
  });

  const { logonId, logonPassword: passwordFieldValue } = useWatch({
    control,
  });

  const isFormValid =
    (logonId?.trim()?.length ?? 0) > 0 &&
    (passwordFieldValue?.trim()?.length ?? 0) > 0;

  const handleBrowseAsGuest = async () => {
    useAuthStore.getState().setGuest(true);
    router.replace({ pathname: '/(tabs)/home' as any });
  };

  const handleForgotPassword = () => {
    router.push('/forgotpassword');
  };

  const handleBiometricPress = useCallback(async () => {
    console.log(
      '[Login] Biometric button pressed, biometricEnabled:',
      biometricEnabled
    );
    if (!biometricEnabled) {
      console.log('[Login] Biometric not enabled — showing alert');
      Alert.alert(
        'Biometric authentication',
        'Please login first to enable biometric authentication.'
      );
      return;
    }
    console.log('[Login] Running biometric authentication...');
    const authenticated = await handleBiometricAuthentication();
    if (!authenticated) {
      console.log('[Login] Biometric authentication failed or cancelled');
      return;
    }
    console.log('[Login] Biometric success — loading saved credentials');
    const raw = await AsyncStorage.getItem(BIOMETRIC_CREDENTIALS_KEY);
    if (!raw) {
      console.log('[Login] No saved credentials found');
      Alert.alert(
        'Biometric login',
        'Saved credentials not found. Please sign in with username and password.'
      );
      return;
    }
    let credentials: BiometricStoredCredentials;
    try {
      credentials = JSON.parse(raw) as BiometricStoredCredentials;
    } catch {
      console.log('[Login] Saved credentials invalid JSON');
      Alert.alert(
        'Biometric login',
        'Saved credentials are invalid. Please sign in with username and password.'
      );
      return;
    }
    if (!credentials.logonId || !credentials.logonPassword) {
      console.log('[Login] Saved credentials incomplete');
      Alert.alert(
        'Biometric login',
        'Saved credentials are incomplete. Please sign in with username and password.'
      );
      return;
    }
    console.log('[Login] Filling form and submitting login');
    setValue('logonId', credentials.logonId);
    setValue('logonPassword', credentials.logonPassword);
    handleSubmit();
  }, [biometricEnabled, setValue, handleSubmit]);

  const dynamicStyles = styles(colors);

  return (
    <SafeAreaView style={dynamicStyles.safeArea}>
      <ScrollView
        style={dynamicStyles.container}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          dynamicStyles.contentContainer,
          { paddingTop: Math.max(insets.top, 16) },
        ]}
      >
        <View style={dynamicStyles.id_passwordcontainer}>
          <View style={dynamicStyles.logoContainer}>
            <LogoIcon
              width={dynamicStyles.logo.width}
              height={dynamicStyles.logo.height}
            />
          </View>
          <View style={dynamicStyles.headingContainer}>
            <Text style={dynamicStyles.title}>Sign In To Your Account</Text>
            <Text style={dynamicStyles.subtitle}>
              To sign in to your account in the application, enter your username
              and password
            </Text>
          </View>

          <Controller
            control={control}
            name="logonId"
            render={({ field: { onChange, value } }) => (
              <View>
                <TextInput
                  placeholder="Username or Account No."
                  value={value}
                  onChangeText={onChange}
                  icon={<Profile />}
                  error={errors.logonId?.message}
                  keyboardType="email-address"
                  containerStyle={dynamicStyles.inputContainer}
                />
              </View>
            )}
          />

          <Controller
            control={control}
            name="logonPassword"
            render={({ field: { onChange, value } }) => (
              <TextInput
                placeholder="Password"
                value={value}
                onChangeText={onChange}
                icon={<Password />}
                secureTextEntry
                error={errors.logonPassword?.message}
                containerStyle={dynamicStyles.passwordContainer}
              />
            )}
          />

          <View style={dynamicStyles.optionsContainer}>
            <TouchableOpacity onPress={handleForgotPassword}>
              <Text style={dynamicStyles.forgotPasswordText}>
                Forgot Password ?
              </Text>
            </TouchableOpacity>

            <CheckBox
              value={rememberMeValue}
              onValueChange={val => setValue('rememberMe', val)}
              label="Remember Me"
            />
          </View>

          <View style={dynamicStyles.continueButtonContainer}>
            <Button
              title="Continue"
              onPress={handleSubmit}
              loading={isSubmitting}
              disabled={!isFormValid}
              fullWidth
              size="large"
              variant={isFormValid ? 'primary' : 'secondary'}
              containerStyle={dynamicStyles.continueButton}
            />
            <Button
              icon={FaceIcon}
              onPress={handleBiometricPress}
              loading={isSubmitting}
              variant="circular"
              size="medium"
              containerStyle={dynamicStyles.circularButton}
              accessibilityLabel={getBiometricButtonLabel()}
            />
          </View>
        </View>
        <View style={dynamicStyles.signUpContainer}>
          <View style={dynamicStyles.line}></View>
          <Text style={dynamicStyles.signUpText}>Don't have account yet ?</Text>
          <View style={dynamicStyles.line}></View>
        </View>

        <View style={dynamicStyles.bottomBtns}>
          <Button
            title="Become a Customer"
            onPress={() => {
              /* Navigation */
            }}
            fullWidth
            size="large"
            containerStyle={dynamicStyles.becomeCustomerButton}
          />
          <Button
            title="Browse as a Guest"
            onPress={handleBrowseAsGuest}
            variant="secondary"
            fullWidth
            size="large"
            containerStyle={dynamicStyles.guestButton}
          />
        </View>

        <View style={dynamicStyles.termsContainer}>
          <Text style={dynamicStyles.termsText}>
            By clicking the "Continue", i have read and agree with the
          </Text>
          <TouchableOpacity>
            <Text style={dynamicStyles.termsLink}>
              Terms sheet, Privacy Policy
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = (colors: any) =>
  StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: colors['app-bg'],
    },
    container: {
      flex: 1,
      backgroundColor: colors['app-bg'],
    },
    contentContainer: {
      paddingHorizontal: padding.xl,
      paddingBottom: padding.full,
    },
    id_passwordcontainer: {
      marginTop: margin.xl,
      paddingHorizontal: padding.xl,
      paddingTop: padding.full,
      marginBottom: margin.full,
      borderColor: colors['app-input-border'],
      borderRadius: borderRadius['2xl'],
      backgroundColor: colors['app-bg'],
      shadowColor: colors.accountyet,
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0.01,
      shadowRadius: 10,
      elevation: 2,
    },
    logoContainer: {
      alignItems: 'center',
    },
    logo: {
      width: 140,
      height: 100,
    },
    headingContainer: {
      marginTop: '10%',
      marginBottom: '10%',
    },
    title: {
      fontSize: fontSize['2xl'],
      fontWeight: fontWeight.bold,
      color: colors['app-login-title'],
      marginBottom: 12,
      textAlign: 'center',
    },
    subtitle: {
      fontSize: fontSize.base,
      color: colors['app-login-subtitle'],
      textAlign: 'center',
    },
    requiredLabel: {
      fontSize: fontSize.xs,
      color: colors['app-input-border-error'],
      marginBottom: 4,
      fontWeight: fontWeight.bold,
    },
    inputContainer: {
      marginBottom: 16,
    },
    passwordContainer: {
      marginBottom: 16,
      shadowColor: '#000',
      // shadowOffset: {
      //   width: 0,
      //   height: 2,
      // },
      // shadowOpacity: 0.12,
      // shadowRadius: 6,
      // elevation: 4,
    },
    optionsContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 20,
    },
    forgotPasswordText: {
      fontSize: fontSize.sm,
      color: colors.primary,
      fontWeight: fontWeight.semibold,
      textDecorationLine: 'underline',
    },
    continueButtonContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 24,
      gap: 12,
    },
    continueButton: {
      flex: 1,
    },
    circularButton: {
      width: 45,
      height: 45,
    },
    signUpContainer: {
      width: '100%',
      alignItems: 'center',
      marginBottom: 12,
      flexDirection: 'row',
      justifyContent: 'center',
    },
    signUpText: {
      fontSize: fontSize.sm,
      color: colors.accountyet,
      paddingHorizontal: padding.sm,
    },
    becomeCustomerButton: {
      marginBottom: 12,
      width: '100%',
    },
    guestButton: {
      marginBottom: 28,
      width: '100%',
    },
    termsContainer: {
      alignItems: 'center',
      marginTop: 8,
    },
    termsText: {
      fontSize: fontSize.sm,
      color: colors['term-Condition-txt-Color'],
    },
    termsLink: {
      fontSize: fontSize.xs,
      color: colors['term-Condition-txt-Color'],
      fontWeight: fontWeight.semibold,
      textDecorationLine: 'underline',
    },
    line: {
      width: '30%',
      height: 1,
      backgroundColor: colors.accountyet,
      borderWidth: 0.3,
      borderColor: colors.accountyet,
      borderRadius: borderRadius.full,
    },
    bottomBtns: {
      marginTop: margin.sm,
      paddingHorizontal: padding.xl,
      paddingTop: padding.full,
      marginBottom: margin.full,
      borderColor: colors['app-input-border'],
      borderRadius: borderRadius['2xl'],
      backgroundColor: colors['app-bg'],
      shadowColor: colors.accountyet,
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0.01,
      shadowRadius: 10,
      elevation: 1,
    },
  });

export default LoginScreen;
