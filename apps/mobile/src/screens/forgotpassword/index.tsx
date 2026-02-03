import { Header } from '@/src/components/ui/Header';
import { padding, margin } from '@glen-raven/ui';
import { useTheme } from '@glen-raven/ui/themes';
import { useRouter } from 'expo-router';
import React, { useRef, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import ForgotPasswordEmail from './ForgotPasswordEmail';
import ForgotPasswordOTP from './ForgotPasswordOTP';
import ForgotPasswordReset from './ForgotPasswordReset';
import { StepIndicator } from '@/src/components/ui/StepIndicator';

export type ForgotPasswordStep = 'email' | 'otp' | 'verifying' | 'reset';

export default function ForgotPasswordController() {
    const { colors } = useTheme();
    const router = useRouter();
    const insets = useSafeAreaInsets();

    const [step, setStep] = useState<ForgotPasswordStep>('email');
    const [email, setEmail] = useState('');
    const [emailError, setEmailError] = useState('');
    const [otp, setOtp] = useState('1234');
    const [otpError, setOtpError] = useState('');
    const [otpTimer, setOtpTimer] = useState(30);
    const otpResendRef = useRef<NodeJS.Timeout | null>(null);
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [passwordError, setPasswordError] = useState('');
    const [passwordStrength, setPasswordStrength] = useState<'weak' | 'medium' | 'strong'>('weak');

    const handleBack = () => {
        if (step === 'otp') {
            setStep('email');
        } else if (step === 'reset') {
            setStep('otp');
        } else {
            router.back();
        }
    };

    const validatePassword = (value: string) => {
        const strong = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]).{8,}$/.test(value);
        setPasswordStrength(strong ? 'strong' : 'weak');
        setPasswordError(strong ? '' : 'Weak');
        return strong;
    };

    React.useEffect(() => {
        if (step === 'otp' && otpTimer > 0) {
            otpResendRef.current = setTimeout(() => setOtpTimer(otpTimer - 1), 1000);
            return () => {
                if (otpResendRef.current) clearTimeout(otpResendRef.current);
            };
        }
    }, [otpTimer, step]);

    const handleSendOtp = () => {
        setOtp('');
        setOtpError('');
        setOtpTimer(30);
        setStep('otp');
    };

    const handleVerifyOtp = () => {
        setStep('reset');
    };

    const renderStep = () => {
        switch (step) {
            case 'email':
                return (
                    <ForgotPasswordEmail
                        email={email}
                        setEmail={setEmail}
                        emailError={emailError}
                        setEmailError={setEmailError}
                        onNext={handleSendOtp}
                    />
                );
            case 'otp':
                return (
                    <ForgotPasswordOTP
                        email={email}
                        otp={otp}
                        setOtp={v => {
                            setOtp(v);
                            setOtpError('');
                        }}
                        otpError={otpError}
                        timer={otpTimer}
                        setTimer={setOtpTimer}
                        onVerify={handleVerifyOtp}
                    />
                );
            case 'reset':
                return (
                    <ForgotPasswordReset
                        password={password}
                        setPassword={v => { setPassword(v); validatePassword(v); }}
                        confirmPassword={confirmPassword}
                        setConfirmPassword={setConfirmPassword}
                        passwordError={passwordError}
                        passwordStrength={passwordStrength}
                    />
                );
            default:
                return null;
        }
    };

    const getStepIndex = () => {
        switch (step) {
            case 'email': return 1;
            case 'otp':
            case 'verifying': return 2;
            case 'reset': return 3;
            default: return 1;
        }
    };
    const dynamicStyles = styles(colors);
    return (
        <SafeAreaView style={dynamicStyles.safeArea}>
            <Header
                title="Forgot Password?"
                onBack={handleBack}
                // rightIcon={<View style={{ width: 40 }} />}
                onRightPress={() => { }}
            />
            <ScrollView
                style={dynamicStyles.container}
                contentContainerStyle={[
                    dynamicStyles.contentContainer,
                    { paddingBottom: insets.bottom + 24 }
                ]}
                showsVerticalScrollIndicator={false}
            >
                {renderStep()}
                <View style={{ marginTop: margin.xl }}>
                    <StepIndicator currentStep={getStepIndex()} totalSteps={3} />
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = (colors: any) => StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: colors['app-bg'],
    },
    container: {
        flex: 1,
    },
    contentContainer: {
        paddingHorizontal: padding.xl,
        paddingTop: margin.xl,
    },
});

