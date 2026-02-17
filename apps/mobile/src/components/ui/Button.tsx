import { useTheme } from '@glen-raven/ui/themes';
import { borderRadius } from '@glen-raven/ui';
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
import type { ResponsiveTokens } from '@glen-raven/ui';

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
  const { colors, responsive } = useTheme();
  const dynamicStyles = styles(colors, responsive);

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
              borderRadius: dynamicStyles.borderRadiusScaled,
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

const styles = (colors: any, r: ResponsiveTokens) => {
  const scale = r.scaleFactor;
  return StyleSheet.create({
    container: {
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: Math.round(16 * scale),
    },
    borderRadiusScaled: Math.round(12 * scale),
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
      width: Math.round(56 * scale),
      height: Math.round(56 * scale),
      borderRadius: Math.round(16 * scale),
      backgroundColor: colors['app-button-primary-bg'],
      justifyContent: 'center',
      alignItems: 'center',
    },
    size_small: {
      paddingVertical: r.spacing[2],
      paddingHorizontal: r.spacing[4],
      minHeight: Math.round(36 * scale),
    },
    size_medium: {
      paddingVertical: r.spacing[3],
      paddingHorizontal: r.spacing[6],
      minHeight: Math.round(48 * scale),
    },
    size_large: {
      paddingVertical: r.spacing[4],
      paddingHorizontal: r.spacing[4],
      minHeight: Math.round(56 * scale),
    },
    text_primary: {
      color: colors['app-button-text-light'],
      fontSize: r.typography.fontSize.base,
      fontWeight: r.typography.fontWeight.semibold,
    },
    text_primarySolid: {
      color: colors['app-button-text-light'],
      fontSize: r.typography.fontSize.base,
      fontWeight: r.typography.fontWeight.semibold,
    },
    text_secondary: {
      color: colors['app-button-text-dark'],
      fontSize: r.typography.fontSize.base,
      fontWeight: r.typography.fontWeight.semibold,
    },
    text_ghost: {
      color: colors['app-primary'],
      fontSize: r.typography.fontSize.base,
      fontWeight: r.typography.fontWeight.semibold,
    },
    text_circular: {
      color: colors['app-button-text-light'],
      fontSize: r.typography.fontSize.lg,
      fontWeight: r.typography.fontWeight.semibold,
    },
    disabled: {
      opacity: 0.5,
    },
    fullWidth: {
      width: '100%',
    },
    text: {
      textAlign: 'center',
      fontSize: r.typography.fontSize['2xl'],
    },
  });
};

export default Button;
