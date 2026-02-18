import { FaceIcon, LogoIcon, Profile, Password } from '@/assets/icons';
import {  BIOMETRIC_CREDENTIALS_KEY, BIOMETRIC_ENABLED_KEY, type BiometricStoredCredentials, } from '@/src/constants/biometric';
import { Button } from '@/src/components/ui/Button';
import { CheckBox } from '@/src/components/ui/CheckBox';
import { TextInput } from '@/src/components/ui/TextInput';
import { getBiometricButtonLabel, handleBiometricAuthentication} from '@/src/utils/biometric';
import { setLocalValue } from '@/src/services/storage';
import { getAndClearGuestContext } from '@/src/services/guestContext';
import { useTheme } from '@glen-raven/ui/themes';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  useMobileLogin,
  useAuthStore,
  mob_login_with_guest_user,
  fetchEnvTokens,
  useTermsAndConditions,
  usePrivacyPolicies,
  Logger,
} from '@glen-raven/shared';
import type { MobileLoginResponse } from '@glen-raven/shared';
import { borderRadius, type ResponsiveTokens } from '@glen-raven/ui';
import React, { useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Keyboard,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Controller, useWatch } from 'react-hook-form';
import { useRouter } from 'expo-router';

export const LoginScreen: React.FC = () => {
  const { colors, responsive } = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [biometricEnabled, setBiometricEnabled] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(BIOMETRIC_ENABLED_KEY).then((value: string | null) => {
      setBiometricEnabled(value === 'true');
    });
  }, []);

  useTermsAndConditions({ autoFetch: true });
  usePrivacyPolicies({ autoFetch: true });

  const [loginError, setLoginError] = useState<string | null>(null);
  const [guestError, setGuestError] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    errors,
    isSubmitting,
    setValue,
    rememberMeValue,
  } = useMobileLogin({
    onSuccess: async (response: MobileLoginResponse, variables) => {
      setLoginError(null);
      useAuthStore.getState().setMobileAuth(response);
      useAuthStore.getState().setGuest(false);
      if (variables.rememberMe) {
        await setLocalValue(
          'mobileAuthResponse',
          JSON.stringify(response)
        );
      }
      await AsyncStorage.setItem(
        BIOMETRIC_CREDENTIALS_KEY,
        JSON.stringify({
          logonId: variables.logonId,
          logonPassword: variables.logonPassword,
        } as BiometricStoredCredentials)
      );
      await AsyncStorage.setItem(BIOMETRIC_ENABLED_KEY, 'true');
      const guestContext = await getAndClearGuestContext();
      if (guestContext?.pathname) {
        const params = { ...(guestContext.params ?? {}) };
        if (guestContext.search != null && guestContext.search !== '') {
          params.q = guestContext.search;
        }
        router.replace({
          pathname: guestContext.pathname as any,
          params,
        });
      } else {
        router.replace({ pathname: '/(tabs)/home' as any });
      }
    },
    onError: error => {
      Logger.error('LoginScreen', 'Login Error', error);
      const errorMessage =
        error instanceof Error
          ? error.message
          : 'Login failed. Please try again.';
      setLoginError(errorMessage);
    },
  });

  const { logonId, logonPassword: passwordFieldValue } = useWatch({
    control,
  });

  const isFormValid =
    (logonId?.trim()?.length ?? 0) > 0 &&
    (passwordFieldValue?.trim()?.length ?? 0) > 0;

  const [isGuestLoading, setIsGuestLoading] = useState(false);

  const handleBrowseAsGuest = async () => {
    Keyboard.dismiss();
    setLoginError(null);
    setGuestError(null);
    try {
      setIsGuestLoading(true);
      await fetchEnvTokens();
      const response = await mob_login_with_guest_user();
      useAuthStore.getState().setMobileAuth(response);
      useAuthStore.getState().setGuest(true);
      router.replace({ pathname: '/(tabs)/home' as any });
    } catch (error) {
      Logger.error('LoginScreen', 'Guest login error', error);
      const errorMessage =
        error instanceof Error
          ? error.message
          : 'Guest login failed. Please try again.';
      setGuestError(errorMessage);
    } finally {
      setIsGuestLoading(false);
    }
  };

  const handleForgotPassword = () => {
    router.push('/forgotpassword');
  };

  const onContinuePress = () => {
    Keyboard.dismiss();
    setLoginError(null);
    setGuestError(null);
    handleSubmit();
  };

  const dynamicStyles = styles(colors, responsive);

  return (
    <SafeAreaView style={dynamicStyles.safeArea}>
      <ScrollView
        style={dynamicStyles.container}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          dynamicStyles.contentContainer,
          { paddingTop: Math.max(insets.top, responsive.padding.lg) },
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

          {(loginError || guestError) ? (
            <View style={dynamicStyles.errorBanner}>
              <Text style={dynamicStyles.errorBannerText}>
                {loginError || guestError}
              </Text>
            </View>
          ) : null}

          <View style={dynamicStyles.continueButtonContainer}>
            <Button
              title="Continue"
              onPress={onContinuePress}
              loading={isSubmitting}
              disabled={!isFormValid}
              fullWidth
              size="large"
              variant={isFormValid ? 'primary' : 'secondary'}
              containerStyle={dynamicStyles.continueButton}
            />
            <Button
              icon={FaceIcon}
              onPress={handleBiometricAuthentication}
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
            loading={isGuestLoading}
            disabled={isGuestLoading}
            variant="secondary"
            fullWidth
            size="large"
            containerStyle={dynamicStyles.guestButton}
          />
        </View>

        <View style={dynamicStyles.termsContainer}>
          <Text style={dynamicStyles.termsText}>
            By clicking the "Continue", I have read and agree with the
          </Text>
          <View style={{flexDirection: 'row', justifyContent: 'center'}}>
          <TouchableOpacity onPress={() => router.push('/termsandconditions')}>
            <Text style={dynamicStyles.termsLink}>
              Terms sheet,
            </Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => router.push('/policies')}>
            <Text style={dynamicStyles.termsLink}>
               Privacy Policy
            </Text>
          </TouchableOpacity>
          </View>
          
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = (colors: any, r: ResponsiveTokens) =>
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
      paddingHorizontal: r.padding.xl,
      paddingBottom: r.padding.full,
    },
    id_passwordcontainer: {
      marginTop: r.margin.xl,
      paddingHorizontal: r.padding.xl,
      paddingTop: r.padding.full,
      marginBottom: r.margin.full,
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
      width: Math.round(140 * r.scaleFactor),
      height: Math.round(100 * r.scaleFactor),
    },
    headingContainer: {
      marginTop: '10%',
      marginBottom: '10%',
    },
    title: {
      fontSize: r.typography.fontSize['2xl'],
      fontWeight: r.typography.fontWeight.bold,
      color: colors['app-login-title'],
      marginBottom: r.padding.md,
      textAlign: 'center',
    },
    subtitle: {
      fontSize: r.typography.fontSize.base,
      color: colors['app-login-subtitle'],
      textAlign: 'center',
    },
    requiredLabel: {
      fontSize: r.typography.fontSize.xs,
      color: colors['app-input-border-error'],
      marginBottom: 4,
      fontWeight: r.typography.fontWeight.bold,
    },
    inputContainer: {
      marginBottom: r.padding.lg,
    },
    passwordContainer: {
      marginBottom: r.padding.lg,
      shadowColor: '#000',
    },
    optionsContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: r.padding.xl,
    },
    forgotPasswordText: {
      fontSize: r.typography.fontSize.sm,
      color: colors.primary,
      fontWeight: r.typography.fontWeight.semibold,
      textDecorationLine: 'underline',
    },
    errorBanner: {
      backgroundColor: colors['app-input-bg-error'] || '#FEE2E2',
      paddingVertical: r.padding.sm,
      paddingHorizontal: r.padding.md,
      borderRadius: borderRadius.md,
      marginBottom: r.padding.md,
    },
    errorBannerText: {
      fontSize: r.typography.fontSize.sm,
      color: colors['app-input-border-error'] || '#B91C1C',
      textAlign: 'center',
    },
    continueButtonContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: r.padding['2xl'],
      gap: r.padding.md,
    },
    continueButton: {
      flex: 1,
    },
    circularButton: {
      width: Math.round(45 * r.scaleFactor),
      height: Math.round(45 * r.scaleFactor),
    },
    signUpContainer: {
      width: '100%',
      alignItems: 'center',
      marginBottom: r.padding.md,
      flexDirection: 'row',
      justifyContent: 'center',
    },
    signUpText: {
      fontSize: r.typography.fontSize.sm,
      color: colors.accountyet,
      paddingHorizontal: r.padding.sm,
    },
    becomeCustomerButton: {
      marginBottom: r.padding.md,
      width: '100%',
    },
    guestButton: {
      marginBottom: r.padding['3xl'],
      width: '100%',
    },
    termsContainer: {
      alignItems: 'center',
      marginTop: r.padding.sm,
    },
    termsText: {
      fontSize: r.typography.fontSize.sm,
      color: colors['term-Condition-txt-Color'],
    },
    termsLink: {
      fontSize: r.typography.fontSize.xs,
      color: colors['term-Condition-txt-Color'],
      fontWeight: r.typography.fontWeight.semibold,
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
      marginTop: r.margin.sm,
      paddingHorizontal: r.padding.xl,
      paddingTop: r.padding.full,
      marginBottom: r.margin.full,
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
