import { useTheme } from '@glen-raven/ui/themes';
import React from 'react';
import { StyleSheet, View } from 'react-native';

export interface StepIndicatorProps {
    totalSteps?: number;
    currentStep: number;
}

export const StepIndicator: React.FC<StepIndicatorProps> = ({ totalSteps = 3, currentStep }) => {
    const { colors } = useTheme();
    const dynamicStyles = styles(colors);

    return (
        <View style={dynamicStyles.container}>
            {Array.from({ length: totalSteps }).map((_, index) => (
                <View
                    key={index}
                    style={[
                        dynamicStyles.step,
                        index + 1 === currentStep ? dynamicStyles.activeStep : dynamicStyles.inactiveStep,
                    ]}
                />
            ))}
        </View>
    );
};

const styles = (colors: any) => StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 24,
        gap: 8,
    },
    step: {
        width: 24,
        height: 4,
        borderRadius: 2,
    },
    activeStep: {
        backgroundColor: colors['app-primary'],
    },
    inactiveStep: {
        backgroundColor: colors['app-border'],
    },
});

export default StepIndicator;
