import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Platform, StyleSheet, TextInput, View } from 'react-native';

import {
  borderRadius,
  margin,
  padding as paddingTokens,
  typography,
} from '@glen-raven/ui';
import { useTheme } from '@glen-raven/ui/themes';

type Props = {
  iconName: keyof typeof Ionicons.glyphMap;
  placeholder: string;
  value: string;
  onChangeText: (v: string) => void;
  keyboardType?: 'default' | 'email-address' | 'number-pad' | 'phone-pad';
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
  isFocused?: boolean;
  onFocusField?: () => void;
  onBlurField?: () => void;
};

export default function UAInput({
  iconName,
  placeholder,
  value,
  onChangeText,
  keyboardType = 'default',
  autoCapitalize = 'sentences',
  isFocused,
  onFocusField,
  onBlurField,
}: Props) {
  const { colors } = useTheme();
  const dynamicStyles = styles(colors);

  return (
    <View style={[dynamicStyles.wrap, isFocused && dynamicStyles.wrapFocused]}>
      <Ionicons
        name={iconName}
        size={18}
        color={
          isFocused ? colors['app-primary-dark'] : colors['app-text-muted']
        }
      />

      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors['app-text-muted']}
        keyboardType={keyboardType}
        autoCapitalize={autoCapitalize}
        autoCorrect={false}
        style={dynamicStyles.input}
        onFocus={onFocusField}
        onBlur={onBlurField}
      />
    </View>
  );
}

const styles = (colors: any) =>
  StyleSheet.create({
    wrap: {
      width: '100%',
      minHeight: 52,
      borderRadius: borderRadius.lg,
      backgroundColor: colors['app-bg-paper'],
      paddingHorizontal: paddingTokens.lg,
      flexDirection: 'row',
      alignItems: 'center',
      columnGap: 12,
      borderWidth: 1,
      borderColor: colors['app-border-subtle'],

      ...Platform.select({
        ios: {
          shadowColor: colors.foreground,
          shadowOffset: { width: 0, height: 0 },
          shadowOpacity: 0.06,
          shadowRadius: 4,
        },
        android: {
          elevation: 1,
        },
      }),
    },

    wrapFocused: {
      borderColor: colors['app-primary-dark'],
    },

    input: {
      flex: 1,
      fontSize: typography.fontSize.base,
      fontWeight: typography.fontWeight.regular,
      color: colors['app-text-primary'],
      paddingVertical: margin.xs,
    },
  });
