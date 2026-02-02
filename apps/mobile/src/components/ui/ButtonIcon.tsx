import { useTheme } from '@glen-raven/ui/themes';
import {
  typography,
  borderRadius,
  padding,
} from '@glen-raven/ui/themes/tokens';
import React from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';

interface GradientConfig {
  colors: string[];
  start?: { x: number; y: number };
  end?: { x: number; y: number };
}

export interface ButtonIconProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'ghost' | 'circular';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  loading?: boolean;

  // New additions
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  iconGap?: number;

  containerStyle?: ViewStyle;
  textStyle?: TextStyle;
  fullWidth?: boolean;
  gradient?: GradientConfig;
}

export const ButtonIcon: React.FC<ButtonIconProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  loading = false,
  containerStyle,
  textStyle,
  fullWidth = false,
  gradient,
  leftIcon,
  rightIcon,
  iconGap = 8,
}) => {
  const { colors } = useTheme();
  const isDisabled = disabled || loading;

  const spinnerColor =
    variant === 'primary' || variant === 'circular'
      ? colors['app-button-text-light']
      : colors['app-button-text-dark'];

  const dynamicStyles = styles(colors);

  const baseStyles = [
    dynamicStyles.container,
    dynamicStyles[variant],
    dynamicStyles[`size_${size}`],
    isDisabled && dynamicStyles.disabled,
    fullWidth && dynamicStyles.fullWidth,
    containerStyle,
  ];

  if (gradient) {
    return (
      <TouchableOpacity
        onPress={onPress}
        disabled={isDisabled}
        activeOpacity={0.7}
        style={[
          { borderRadius: borderRadius.lg, overflow: 'hidden' },
          fullWidth && { width: '100%' },
        ]}
      >
        <View style={baseStyles}>
          {loading ? (
            <ActivityIndicator color={spinnerColor} />
          ) : (
            <View style={[dynamicStyles.contentRow, { columnGap: iconGap }]}>
              {leftIcon ? (
                <View style={dynamicStyles.iconSlot}>{leftIcon}</View>
              ) : null}

              <Text
                style={[
                  dynamicStyles.text,
                  dynamicStyles[`text_${variant}`],
                  textStyle,
                ]}
                numberOfLines={1}
                ellipsizeMode="tail"
              >
                {title}
              </Text>

              {rightIcon ? (
                <View style={dynamicStyles.iconSlot}>{rightIcon}</View>
              ) : null}
            </View>
          )}
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      style={baseStyles}
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.7}
    >
      {loading ? (
        <ActivityIndicator color={spinnerColor} />
      ) : (
        <View style={[dynamicStyles.contentRow, { columnGap: iconGap }]}>
          {leftIcon ? (
            <View style={dynamicStyles.iconSlot}>{leftIcon}</View>
          ) : null}

          <Text
            style={[
              dynamicStyles.text,
              dynamicStyles[`text_${variant}`],
              textStyle,
            ]}
            numberOfLines={1}
            ellipsizeMode="tail"
          >
            {title}
          </Text>

          {rightIcon ? (
            <View style={dynamicStyles.iconSlot}>{rightIcon}</View>
          ) : null}
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = (colors: any) =>
  StyleSheet.create({
    container: {
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: borderRadius.lg,
    },
    primary: {
      backgroundColor: colors['app-button-primary-bg'],
    },
    secondary: {
      backgroundColor: colors['app-button-secondary-bg'],
    },
    ghost: {
      backgroundColor: colors['app-bg'],
      borderWidth: 1,
      borderColor: colors['app-primary'],
    },
    circular: {
      width: 56,
      height: 56,
      borderRadius: borderRadius.full,
      backgroundColor: colors['app-button-primary-bg'],
      justifyContent: 'center',
      alignItems: 'center',
    },
    size_small: {
      paddingVertical: padding.sm,
      paddingHorizontal: padding.md,
      minHeight: 36,
    },
    size_medium: {
      paddingVertical: padding.md,
      paddingHorizontal: padding.lg,
      minHeight: 48,
    },
    size_large: {
      paddingVertical: padding.lg,
      paddingHorizontal: padding.xl,
      minHeight: 56,
    },
    text_primary: {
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
    },
    contentRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
    },
    iconSlot: {
      alignItems: 'center',
      justifyContent: 'center',
    },
  });

export default ButtonIcon;
