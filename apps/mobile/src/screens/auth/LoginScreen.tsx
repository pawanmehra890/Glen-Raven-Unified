import { FaceIcon, LogoIcon } from '@/assets/icons';
import { Button } from '@/src/components/ui/Button';
import { CheckBox } from '@/src/components/ui/CheckBox';
import { TextInput } from '@/src/components/ui/TextInput';
import { useTheme } from '@glen-raven/ui/themes';
import { useLogin } from '@glen-raven/shared';
import { borderRadius, typography, padding, margin } from '@glen-raven/ui';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Controller } from 'react-hook-form';
import { useRouter } from 'expo-router';

const { fontSize, fontWeight, lineHeight } = typography;

export const LoginScreen: React.FC = () => {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const {
    control,
    handleSubmit,
    errors,
    isSubmitting,
    setValue,
    rememberMeValue,
  } = useLogin({
    onSuccess: async response => {
      console.log('Login Success:', response);
      // await AsyncStorage.setItem('token', response.accessToken);
      router.replace('/');
    },
    onError: error => {
      console.error('Login Error:', error);
    },
  });
  const handleForgotPassword = () => {
    router.push('/forgotpassword');
  };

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
              To sign in to your account in the application, enter your email
              and password
            </Text>
          </View>

          <Controller
            control={control}
            name="email"
            render={({ field: { onChange, value } }) => (
              <TextInput
                placeholder="Username or Account No."
                value={value}
                onChangeText={onChange}
                icon="user"
                error={errors.email?.message}
                keyboardType="email-address"
                containerStyle={dynamicStyles.inputContainer}
              />
            )}
          />

          <Controller
            control={control}
            name="password"
            render={({ field: { onChange, value } }) => (
              <TextInput
                placeholder="Password"
                value={value}
                onChangeText={onChange}
                icon="lock"
                secureTextEntry
                error={errors.password?.message}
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
              fullWidth
              size="large"
              containerStyle={dynamicStyles.continueButton}
            />
            <Button
              icon={FaceIcon}
              onPress={() => {
                /* Handle Face ID */
              }}
              loading={isSubmitting}
              variant="circular"
              size="medium"
              containerStyle={dynamicStyles.circularButton}
            />
          </View>
        </View>
        <View style={dynamicStyles.signUpContainer}>
          <Text style={dynamicStyles.signUpText}>Don't have account yet ?</Text>
        </View>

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
          title="Browse as Guest"
          onPress={() => {
            /* Navigation */
          }}
          variant="secondary"
          fullWidth
          size="large"
          containerStyle={dynamicStyles.guestButton}
        />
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
      marginTop: margin.full,
      paddingHorizontal: padding.xl,
      paddingTop: padding.full,
      borderWidth: 0.2,
      borderColor: colors['app-border'],
      borderRadius: borderRadius['2xl'],
      marginBottom: margin.full,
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
      fontSize: fontSize.sm,
      color: colors['app-login-subtitle'],
      textAlign: 'center',
    },
    inputContainer: {
      marginBottom: 16,
    },
    passwordContainer: {
      marginBottom: 16,
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.12,
      shadowRadius: 6,
      elevation: 4,
    },
    optionsContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 20,
    },
    forgotPasswordText: {
      fontSize: fontSize.sm,
      color: colors['app-text-link'],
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
      alignItems: 'center',
      marginBottom: 12,
    },
    signUpText: {
      fontSize: fontSize.sm,
      color: colors['app-text-placeholder'],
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
      color: colors['app-text-secondary'],
    },
    termsLink: {
      fontSize: fontSize.xs,
      color: colors['app-text-primary'],
      fontWeight: fontWeight.semibold,
      textDecorationLine: 'underline',
    },
  });

export default LoginScreen;
