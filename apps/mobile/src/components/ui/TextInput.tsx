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

export interface TextInputProps {
  placeholder?: string;
  value: string;
  onChangeText: (text: string) => void;
  secureTextEntry?: boolean;
  icon?: string | React.ElementType;
  error?: string;
  editable?: boolean;
  keyboardType?: 'default' | 'email-address' | 'numeric' | 'phone-pad';
  containerStyle?: ViewStyle;
  inputStyle?: TextStyle;
  onFocus?: () => void;
  onBlur?: () => void;
}

const { fontSize } = typography;

export const TextInput: React.FC<TextInputProps> = ({
  placeholder,
  value,
  onChangeText,
  secureTextEntry = false,
  icon: Icon,
  error,
  editable = true,
  keyboardType = 'default',
  containerStyle,
  inputStyle,
  onFocus,
  onBlur,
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

  const getBorderColor = () => {
    if (error) return colors['app-input-border-error'];
    if (isFocused) return colors['app-input-border-focused'];
    return colors['app-input-border'];
  };

  const getBackgroundColor = () => {
    if (error) return colors['app-input-bg-error'];
    return '#FFFFFF';
  };

  const dynamicStyles = styles(colors);

  const renderIcon = () => {
    if (!Icon) return null;

    const iconColor = error
      ? colors['app-input-border-error']
      : isFocused
        ? colors['app-primary']
        : colors['app-input-placeholder'];

    if (typeof Icon === 'string') {
      return (
        <FontAwesome
          name={Icon as any}
          size={fontSize.base}
          color={iconColor}
          style={dynamicStyles.icon}
        />
      );
    }

    return (
      <View style={dynamicStyles.icon}>
        <Icon width={fontSize.base} height={fontSize.base} color={iconColor} />
      </View>
    );
  };

  return (
    <View style={containerStyle}>
      <View
        style={[
          dynamicStyles.container,
          {
            borderColor: getBorderColor(),
            backgroundColor: getBackgroundColor(),
          },
        ]}
      >
        {renderIcon()}
        <RNTextInput
          style={[dynamicStyles.input, inputStyle]}
          placeholder={placeholder}
          placeholderTextColor={colors['app-input-placeholder']}
          value={value}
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
              color={colors['app-input-placeholder']}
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
      borderRadius: borderRadius['2xl'],
      paddingHorizontal: padding['2xl'],
      height: 50,
      borderWidth: 1,
    },
    icon: {
      marginRight: margin.md,
    },
    input: {
      flex: 1,
      fontSize: fontSize.base,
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
