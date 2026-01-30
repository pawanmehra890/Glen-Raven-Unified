import { Button } from '@/src/components/ui/Button';
import PasswordStrengthMeter from '@/src/components/ui/PasswordStrengthMeter';
import { StepIndicator } from '@/src/components/ui/StepIndicator';
import { TextInput } from '@/src/components/ui/TextInput';
import { borderRadius, margin, padding as paddingTokens, typography } from '@glen-raven/ui';
import { useTheme } from '@glen-raven/ui/themes';
import { StyleSheet, Text, View } from 'react-native';

const { fontSize, fontWeight } = typography;

interface Props {
    password: string;
    setPassword: (v: string) => void;
    confirmPassword: string;
    setConfirmPassword: (v: string) => void;
    passwordError: string;
    passwordStrength: 'weak' | 'medium' | 'strong';
}

export default function ForgotPasswordReset({
    password,
    setPassword,
    confirmPassword,
    setConfirmPassword,
    passwordError,
    passwordStrength,
}: Props) {
    const { colors } = useTheme();
    const dynamicStyles = styles(colors);

    return (
        <View style={dynamicStyles.cardContainer}>
            <View style={dynamicStyles.headingContainer}>
                <Text style={dynamicStyles.title}>Reset Password</Text>
                <Text style={dynamicStyles.subtitle}>
                    Create a strong password including at least one symbol, number, and uppercase letter.
                </Text>
            </View>

            <View style={dynamicStyles.formContainer}>
                <TextInput
                    placeholder="New Password"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                    icon="lock"
                    containerStyle={dynamicStyles.inputContainer}
                />

                <TextInput
                    placeholder="Confirm new Password"
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                    secureTextEntry
                    icon="lock"
                    containerStyle={dynamicStyles.inputContainer}
                />

                <PasswordStrengthMeter
                    strength={passwordStrength}
                    error={passwordError}
                    match={password === confirmPassword}
                    hasConfirm={confirmPassword.length > 0}
                />

                <Button
                    title="Change Password"
                    onPress={() => { alert('Password changed successfully!') }}
                    fullWidth
                    size="large"
                    containerStyle={dynamicStyles.button}
                />
            </View>

            <View style={dynamicStyles.footer}>
                <StepIndicator currentStep={3} totalSteps={3} />
            </View>
        </View>
    );
}

const styles = (colors: any) => StyleSheet.create({
    cardContainer: {
        marginTop: margin.xl,
        paddingHorizontal: paddingTokens.xl,
        paddingVertical: paddingTokens.xl,
        borderWidth: 0.5,
        borderColor: colors['app-input-border'],
        borderRadius: borderRadius['2xl'],
        backgroundColor: colors['app-bg'],
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 12,
        elevation: 3,
    },
    headingContainer: {
        marginBottom: margin.xl,
        alignItems: 'center',
    },
    title: {
        fontSize: fontSize['2xl'],
        fontWeight: fontWeight.bold,
        color: colors['app-login-title'],
        marginBottom: 8,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: fontSize.sm,
        color: colors['app-login-subtitle'] || '#666666',
        textAlign: 'center',
        lineHeight: 20,
    },
    formContainer: {
        width: '100%',
    },
    inputContainer: {
        marginBottom: 16,
    },
    button: {
        marginTop: 24,
        backgroundColor: colors['app-primary'],
    },
    footer: {
        marginTop: 32,
        alignItems: 'center',
    },
});

