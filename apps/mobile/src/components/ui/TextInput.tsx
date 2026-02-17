import { useTheme } from '@glen-raven/ui/themes';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import React, { useState } from 'react';
import { borderRadius } from '@glen-raven/ui';
import {
  TextInput as RNTextInput,
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import type { ResponsiveTokens } from '@glen-raven/ui';

export type TextInputAppearance = 'default' | 'filled' | 'underlined';

export interface TextInputProps {
  placeholder?: string;
  value: string;
  onChangeText: (text: string) => void;
  secureTextEntry?: boolean;
  icon?: React.ReactNode;
  error?: string;
  editable?: boolean;
  keyboardType?: 'default' | 'email-address' | 'numeric' | 'phone-pad';
  containerStyle?: ViewStyle;
  inputStyle?: TextStyle;
  onFocus?: () => void;
  onBlur?: () => void;
  /** 'filled' = background #F2F3F7, no border; 'underlined' = background #135BEC, bottom border only */
  appearance?: TextInputAppearance;
  /** Custom color for the eye icon (when secureTextEntry is true) */
  eyeIconColor?: string;
  /** Custom border color */
  borderColor?: string;
  /** Custom background color */
  backgroundColor?: string;
  /** Custom border radius */
  borderRadius?: number;
}

const FILLED_BACKGROUND = '#F2F3F7';

export const TextInput: React.FC<TextInputProps> = ({
  placeholder,
  value,
  onChangeText,
  secureTextEntry = false,
  icon,
  error,
  editable = true,
  keyboardType = 'default',
  containerStyle,
  inputStyle,
  onFocus,
  onBlur,
  appearance = 'default',
  eyeIconColor,
  borderColor,
  backgroundColor,
  borderRadius,
}) => {
  const { colors, responsive } = useTheme();
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const dynamicStyles = styles(colors, responsive);
  const scale = responsive.scaleFactor;
  const eyeIconSize = Math.round(16 * scale);
  const errorIconSize = Math.round(12 * scale);

  const handleFocus = () => {
    setIsFocused(true);
    if (onFocus) onFocus();
  };

  const handleBlur = () => {
    setIsFocused(false);
    if (onBlur) onBlur();
  };

  const isFilled = appearance === 'filled';
  const isUnderlined = appearance === 'underlined';

  const getBorderColor = () => {
    if (borderColor) return borderColor;
    if (isFilled) return 'transparent';
    if (error) return colors['app-input-border-error'];
    if (isFocused) return colors['app-input-border-focused'];
    return colors['app-input-border'];
  };

  const getBackgroundColor = () => {
    if (backgroundColor) return backgroundColor;
    if (error) return colors['app-input-bg-error'];
    if (isUnderlined) return '#FFFFFF';
    if (isFilled) return FILLED_BACKGROUND;
    return '#FFFFFF';
  };

  const getBorderWidth = () => {
    if (isUnderlined) return 0;
    if (isFilled && !borderColor) return 0;
    return 1;
  };

  const getBorderTopWidth = () => (isUnderlined ? 1 : 0);
  const getBorderBottomWidth = () => (isUnderlined ? 1 : 0);
  const getBorderLeftWidth = () => (isUnderlined ? 1 : 0);
  const getBorderRightWidth = () => (isUnderlined ? 1 : 0);

  return (
    <View style={containerStyle}>
      <View
        style={[
          dynamicStyles.container,
          {
            borderColor: getBorderColor(),
            backgroundColor: getBackgroundColor(),
            ...(!(isUnderlined || borderColor) && {
              borderWidth: getBorderWidth(),
            }),
            ...(isUnderlined || borderColor
              ? {
                  borderTopWidth: getBorderTopWidth(),
                  borderBottomWidth: getBorderBottomWidth(),
                  borderLeftWidth: getBorderLeftWidth(),
                  borderRightWidth: getBorderRightWidth(),
                }
              : {}),
            ...(borderRadius !== undefined && { borderRadius }),
          },
        ]}
      >
        {icon && <View style={dynamicStyles.icon}>{icon}</View>}
        <RNTextInput
          style={[dynamicStyles.input, inputStyle]}
          placeholder={placeholder}
          placeholderTextColor={colors.placeHolderColor}
          value={value || ''}
          onChangeText={onChangeText}
          secureTextEntry={secureTextEntry && !isPasswordVisible}
          editable={editable}
          keyboardType={keyboardType}
          onFocus={handleFocus}
          onBlur={handleBlur}
        />
        {secureTextEntry && (
          <TouchableOpacity
            onPress={() => setIsPasswordVisible(!isPasswordVisible)}
            style={dynamicStyles.eyeIcon}
          >
            <FontAwesome
              name={isPasswordVisible ? 'eye' : 'eye-slash'}
              size={eyeIconSize}
              color={eyeIconColor ?? colors['app-input-placeholder']}
            />
          </TouchableOpacity>
        )}
      </View>
      {error && (
        <View style={dynamicStyles.errorContainer}>
          <FontAwesome
            name="exclamation-circle"
            size={errorIconSize}
            color={colors['app-input-border-error']}
          />
          <Text style={dynamicStyles.errorText}>{error}</Text>
        </View>
      )}
    </View>
  );
};

const styles = (colors: any, r: ResponsiveTokens) => {
  const scale = r.scaleFactor;
  return StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      borderRadius: Math.round(16 * scale),
      paddingHorizontal: r.padding.xl,
      height: Math.round(50 * scale),
      borderWidth: 1,
    },
    icon: {
      marginRight: r.margin.md,
    },
    input: {
      flex: 1,
      fontSize: r.typography.fontSize.lg,
      color: colors['app-input-text'],
      fontFamily: 'System',
    },
    eyeIcon: {
      padding: r.padding.sm,
      marginRight: Math.round(-8 * scale),
    },
    errorContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: r.margin.xs,
      paddingHorizontal: r.padding.xs,
    },
    errorText: {
      color: colors['app-input-border-error'],
      fontSize: r.typography.fontSize.sm,
      marginLeft: r.margin.sm,
      marginTop: r.margin.xs,
    },
  });
};

export default TextInput;
