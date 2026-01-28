import { useTheme } from '@glen-raven/ui/themes';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import React, { useState } from 'react';
import { TextInput as RNTextInput, StyleSheet, Text, TextStyle, TouchableOpacity, View, ViewStyle } from 'react-native';

export interface TextInputProps {
  placeholder?: string;
  value: string;
  onChangeText: (text: string) => void;
  secureTextEntry?: boolean;
  icon?: string;
  error?: string;
  editable?: boolean;
  keyboardType?: 'default' | 'email-address' | 'numeric' | 'phone-pad';
  containerStyle?: ViewStyle;
  inputStyle?: TextStyle;
  onFocus?: () => void;
  onBlur?: () => void;
}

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

  return (
    <View style={containerStyle}>
      <View
        style={[
          dynamicStyles.container,
          {
            borderColor: getBorderColor(),
            backgroundColor: getBackgroundColor(),
          }
        ]}
      >
        {icon && (
          <FontAwesome
            name={icon as any}
            size={18}
            color={error ? colors['app-input-border-error'] : (isFocused ? colors['app-primary'] : colors['app-input-placeholder'])}
            style={dynamicStyles.icon}
          />
        )}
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
      {error && <View style={dynamicStyles.errorContainer}>
        <FontAwesome name="exclamation-circle" size={12} color={colors['app-input-border-error']} />
        <Text style={dynamicStyles.errorText}>{error}</Text>
      </View>}
    </View>
  );
};

const styles = (colors: any) => StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 50,
    borderWidth: 1,
  },
  icon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    fontSize: 14,
    color: colors['app-input-text'],
    fontFamily: 'System',
  },
  eyeIcon: {
    padding: 8,
    marginRight: -8,
  },
  errorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    paddingHorizontal: 4,
  },
  errorText: {
    color: colors['app-input-border-error'],
    fontSize: 12,
    marginLeft: 4,
  },
});

export default TextInput;
