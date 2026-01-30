import { Button } from '@/src/components/ui/Button';
import OtpInput from '@/src/components/ui/OtpInput';
import { StepIndicator } from '@/src/components/ui/StepIndicator';
import { borderRadius, margin, padding as paddingTokens, typography } from '@glen-raven/ui';
import { useTheme } from '@glen-raven/ui/themes';
import { useEffect, useMemo } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { fontSize, fontWeight } = typography;

interface Props {
    email?: string;
    otp: string;
    setOtp: (v: string) => void;
    otpError: string;
    timer: number;
    setTimer: (v: number) => void;
    onVerify: () => void;
}

export default function ForgotPasswordOTP({ email, otp, setOtp, timer, setTimer, onVerify }: Props) {
    const { colors } = useTheme();

    useEffect(() => {
        if (timer <= 0) return;
        const interval = setInterval(() => {
            setTimer(timer - 1);
        }, 1000);
        return () => clearInterval(interval);
    }, [timer]);

    const maskedEmail = useMemo(() => {
        if (!email || !email.includes('@')) return '';
        return email.replace(/(.{2}).+(@.*)/, '$1****$2');
    }, [email]);

    const handleOtpChange = (value: string) => {
        setOtp(value);
    };

    const dynamicStyles = styles(colors);

    return (
        <View style={dynamicStyles.cardContainer}>
            <View style={dynamicStyles.headingContainer}>
                <Text style={dynamicStyles.title}>Enter OTP</Text>
                <Text style={dynamicStyles.subtitle}>
                    Enter the 4-digit OTP sent to your email
                </Text>
                {maskedEmail ? (
                    <Text style={dynamicStyles.email}>{maskedEmail}</Text>
                ) : null}
            </View>

            <View style={dynamicStyles.formContainer}>
                <OtpInput
                    value={otp}
                    onChange={handleOtpChange}
                    length={4}
                />

                <Button
                    title="Continue"
                    onPress={onVerify}
                    fullWidth
                    size="large"
                    containerStyle={dynamicStyles.button}
                />

                <View style={dynamicStyles.footerLinks}>
                    <Text style={dynamicStyles.footerText}>Didn't get the OTP? </Text>
                    {timer > 0 ? (
                        <Text style={dynamicStyles.timer}>
                            {`00:${timer.toString().padStart(2, '0')}`}
                        </Text>
                    ) : (
                        <TouchableOpacity onPress={() => setTimer(30)}>
                            <Text style={dynamicStyles.resend}>Resend OTP</Text>
                        </TouchableOpacity>
                    )}
                </View>
            </View>

            <View style={dynamicStyles.footer}>
                <StepIndicator currentStep={2} totalSteps={3} />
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
    },
    subtitle: {
        fontSize: fontSize.sm,
        color: colors['app-login-subtitle'] || '#666666',
        textAlign: 'center',
        lineHeight: 20,
        marginBottom: 8,
    },
    email: {
        fontSize: fontSize.sm,
        color: colors['app-login-link'] || '#0A185B',
        fontWeight: fontWeight.semibold,
        textDecorationLine: 'underline',
    },
    formContainer: {
        width: '100%',
        alignItems: 'center',
    },
    button: {
        marginTop: 32,
        width: '100%',
        backgroundColor: colors['app-primary'],
    },
    footerLinks: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 24,
    },
    footerText: {
        color: colors['app-input-placeholder'] || '#999999',
        fontSize: fontSize.sm,
    },
    timer: {
        color: colors['app-primary-dark'],
        fontWeight: fontWeight.bold,
        fontSize: fontSize.sm,
    },
    resend: {
        color: colors['app-login-link'] || '#0A185B',
        fontWeight: fontWeight.bold,
        fontSize: fontSize.sm,
        textDecorationLine: 'underline',
    },
    footer: {
        marginTop: 32,
        alignItems: 'center',
    },
});

