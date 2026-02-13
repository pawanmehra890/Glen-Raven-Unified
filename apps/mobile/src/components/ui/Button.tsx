import { useTheme } from '@glen-raven/ui/themes';
import {
  spacing,
  typography,
  borderRadius,
} from '@glen-raven/ui/themes/tokens';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  ViewStyle,
} from 'react-native';

interface GradientConfig {
  colors: [string, string, ...string[]];
  start?: { x: number; y: number };
  end?: { x: number; y: number };
}

export interface ButtonProps {
  title?: string;
  onPress: () => void;
  variant?: 'primary' | 'primarySolid' | 'secondary' | 'ghost' | 'circular';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  loading?: boolean;
  icon?: React.ElementType;
  containerStyle?: ViewStyle;
  textStyle?: TextStyle;
  textColor?: string;
  fullWidth?: boolean;
  gradient?: GradientConfig;
  accessibilityLabel?: string;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  loading = false,
  containerStyle,
  textStyle,
  textColor,
  fullWidth = false,
  gradient,
  icon: Icon,
  accessibilityLabel,
}) => {
  const { colors } = useTheme();
  const dynamicStyles = styles(colors);

  const buttonContent = loading ? (
    <ActivityIndicator
      color={
        variant === 'primary' || variant === 'primarySolid'
          ? colors['app-button-text-light']
          : colors['app-button-text-dark']
      }
    />
  ) : Icon ? (
    <Icon />
  ) : (
    <Text
      style={[
        dynamicStyles.text,
        dynamicStyles[`text_${variant}`],
        textColor && { color: textColor },
        textStyle,
      ]}
    >
      {title}
    </Text>
  );

  const baseStyles = [
    dynamicStyles.container,
    dynamicStyles[variant],
    dynamicStyles[`size_${size}`],
    disabled && dynamicStyles.disabled,
    fullWidth && dynamicStyles.fullWidth,
    containerStyle,
  ];

  const activeGradient =
    gradient ||
    (variant === 'primary'
      ? {
          colors: [
            colors['app-button-primary-dark'],
            colors['app-button-primary-light'],
          ] as [string, string, ...string[]],
          start: { x: 0, y: 0 },
          end: { x: 1.5, y: 0 },
        }
      : undefined);

  if (activeGradient) {
    return (
      <TouchableOpacity
        onPress={onPress}
        disabled={disabled || loading}
        activeOpacity={0.7}
        accessibilityLabel={accessibilityLabel}
        style={[
          dynamicStyles.container,
          disabled && dynamicStyles.disabled,
          fullWidth && dynamicStyles.fullWidth,
          containerStyle,
          { overflow: 'hidden', backgroundColor: 'transparent' },
        ]}
      >
        <LinearGradient
          colors={activeGradient.colors}
          start={activeGradient.start || { x: 0, y: 0 }}
          end={activeGradient.end || { x: 1, y: 0 }}
          style={[
            dynamicStyles[`size_${size}`],
            {
              width: '100%',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: borderRadius.lg,
            },
          ]}
        >
          {buttonContent}
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      style={baseStyles}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.7}
      accessibilityLabel={accessibilityLabel}
    >
      {buttonContent}
    </TouchableOpacity>
  );
};

const styles = (colors: any) =>
  StyleSheet.create({
    container: {
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: borderRadius.xl,
    },
    primary: {
      backgroundColor: colors['app-button-primary-bg'],
    },
    primarySolid: {
      backgroundColor: colors['app-button-primary-dark'],
    },
    secondary: {
      backgroundColor: colors['app-button-secondary-bg'],
    },
    ghost: {
      backgroundColor: 'transparent',
      borderWidth: 1,
      borderColor: colors['app-primary'],
    },
    circular: {
      width: 56,
      height: 56,
      borderRadius: borderRadius.xl,
      backgroundColor: colors['app-button-primary-bg'],
      justifyContent: 'center',
      alignItems: 'center',
    },
    size_small: {
      paddingVertical: spacing[2],
      paddingHorizontal: spacing[4],
      minHeight: 36,
    },
    size_medium: {
      paddingVertical: spacing[3],
      paddingHorizontal: spacing[6],
      minHeight: 48,
    },
    size_large: {
      paddingVertical: spacing[4],
      paddingHorizontal: spacing[4],
      minHeight: 56,
    },
    text_primary: {
      color: colors['app-button-text-light'],
      fontSize: typography.fontSize.base,
      fontWeight: typography.fontWeight.semibold,
    },
    text_primarySolid: {
      color: colors['app-button-text-light'],
      fontSize: typography.fontSize.base,
      fontWeight: typography.fontWeight.semibold,
    },
    text_secondary: {
      color: colors['app-button-text-dark'],
      fontSize: typography.fontSize.base,
      fontWeight: typography.fontWeight.semibold,
    },
    text_ghost: {
      color: colors['app-primary'],
      fontSize: typography.fontSize.base,
      fontWeight: typography.fontWeight.semibold,
    },
    text_circular: {
      color: colors['app-button-text-light'],
      fontSize: typography.fontSize.lg,
      fontWeight: typography.fontWeight.semibold,
    },
    disabled: {
      opacity: 0.5,
    },
    fullWidth: {
      width: '100%',
    },
    text: {
      textAlign: 'center',
      fontSize: typography.fontSize['2xl'],
      // fontWeight: typography.fontWeight.semibold,
    },
  });

export default Button;
