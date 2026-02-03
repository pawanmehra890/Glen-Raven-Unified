import { useTheme } from '@glen-raven/ui/themes';
import { borderRadius, margin } from '@glen-raven/ui/themes/tokens';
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
        marginTop: margin.xl,
        gap: margin.md,
    },
    step: {
        width: '10%',
        height: 2.5,
        borderRadius: borderRadius.sm,
    },
    activeStep: {
        backgroundColor: colors['app-primary'],
    },
    inactiveStep: {
        backgroundColor: colors['app-input-border'] || '#E4E9F2',
    },
});

export default StepIndicator;
