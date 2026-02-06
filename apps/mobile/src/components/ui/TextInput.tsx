import { useTheme } from '@glen-raven/ui/themes';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import React, { useState } from 'react';
import { borderRadius, typography, padding, margin } from '@glen-raven/ui';
import {
  TextInput as RNTextInput,
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';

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
}

const { fontSize } = typography;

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
}) => {
  const { colors } = useTheme();
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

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
    if (isFilled) return 'transparent';
    if (error) return colors['app-input-border-error'];
    if (isFocused) return colors['app-input-border-focused'];
    return colors['app-input-border'];
  };

  const getBackgroundColor = () => {
    if (error) return colors['app-input-bg-error'];
    if (isUnderlined) return '#FFFFFF';
    if (isFilled) return FILLED_BACKGROUND;
    return '#FFFFFF';
  };

  const getBorderWidth = () => {
    if (isUnderlined) return 0;
    if (isFilled) return 0;
    return 1;
  };

  const getBorderBottomWidth = () => (isUnderlined ? 1 : 0);

  const dynamicStyles = styles(colors);

  return (
    <View style={containerStyle}>
      <View
        style={[
          dynamicStyles.container,
          {
            borderColor: getBorderColor(),
            backgroundColor: getBackgroundColor(),
            borderWidth: getBorderWidth(),
            borderBottomWidth: getBorderBottomWidth(),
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
              size={16}
              color={eyeIconColor ?? colors['app-input-placeholder']}
            />
          </TouchableOpacity>
        )}
      </View>
      {error && (
        <View style={dynamicStyles.errorContainer}>
          <FontAwesome
            name="exclamation-circle"
            size={12}
            color={colors['app-input-border-error']}
          />
          <Text style={dynamicStyles.errorText}>{error}</Text>
        </View>
      )}
    </View>
  );
};

const styles = (colors: any) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      borderRadius: borderRadius.xl,
      paddingHorizontal: padding.xl,
      height: 50,
      borderWidth: 1,
    },
    icon: {
      marginRight: margin.md,
    },
    input: {
      flex: 1,
      fontSize: fontSize.lg,
      color: colors['app-input-text'],
      fontFamily: 'System',
    },
    eyeIcon: {
      padding: padding.sm,
      marginRight: -8,
    },
    errorContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: margin.xs,
      paddingHorizontal: padding.xs,
    },
    errorText: {
      color: colors['app-input-border-error'],
      fontSize: fontSize.sm,
      marginLeft: margin.sm,
      marginTop: margin.xs,
    },
  });

export default TextInput;
