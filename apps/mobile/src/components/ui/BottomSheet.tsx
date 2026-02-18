import React, { useMemo, useState } from 'react';
import {
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
  ScrollView,
} from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import {
  borderRadius,
  typography,
  padding as paddingTokens,
  margin as marginTokens,
} from '@glen-raven/ui';
import { useTheme } from '@glen-raven/ui/themes';

export interface DropdownOption {
  value: string;
  label: string;
}

export interface DropdownProps {
  placeholder?: string;
  value: string;
  onSelect: (value: string) => void;
  options: DropdownOption[];
  icon?: React.ReactNode;
  containerStyle?: ViewStyle;
  error?: string;
}

export const Dropdown: React.FC<DropdownProps> = ({
  placeholder = 'Select',
  value,
  onSelect,
  options,
  icon,
  containerStyle,
  error,
}) => {
  const { colors } = useTheme();
  const dynamicStyles = useMemo(() => styles(colors), [colors]);
  const [open, setOpen] = useState(false);

  const selectedOption = useMemo(
    () => options.find(o => o.value === value),
    [options, value]
  );

  const displayText = selectedOption?.label ?? (value || '');
  const showPlaceholder = !displayText;

  const handleSelect = (option: DropdownOption) => {
    onSelect(option.value);
    setOpen(false);
  };

  const chevronColor =
    colors['app-text-muted'] ??
    colors['app-input-placeholder'] ??
    colors.placeHolderColor;

  const placeholderColor =
    colors['app-input-placeholder'] ?? colors.placeHolderColor;

  return (
    <View style={containerStyle}>
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => setOpen(true)}
        style={[dynamicStyles.container, error && dynamicStyles.containerError]}
      >
        {icon && <View style={dynamicStyles.icon}>{icon}</View>}

        <Text
          style={[
            dynamicStyles.text,
            showPlaceholder && dynamicStyles.placeholder,
          ]}
          numberOfLines={1}
        >
          {showPlaceholder ? placeholder : displayText}
        </Text>

        <View style={dynamicStyles.chevron}>
          <FontAwesome name="chevron-down" size={16} color={chevronColor} />
        </View>
      </TouchableOpacity>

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

      <Modal
        visible={open}
        transparent
        animationType="fade"
        onRequestClose={() => setOpen(false)}
      >
        <TouchableOpacity
          style={dynamicStyles.modalOverlay}
          activeOpacity={1}
          onPress={() => setOpen(false)}
        >
          <View style={dynamicStyles.modalContent}>
            <ScrollView
              style={dynamicStyles.optionsScroll}
              keyboardShouldPersistTaps="handled"
            >
              {options.map(option => (
                <TouchableOpacity
                  key={option.value}
                  style={dynamicStyles.optionRow}
                  onPress={() => handleSelect(option)}
                  activeOpacity={0.7}
                >
                  <Text style={dynamicStyles.optionText}>{option.label}</Text>

                  {option.value === value && (
                    <FontAwesome
                      name="check"
                      size={14}
                      color={colors['app-primary-dark'] ?? colors['app-primary']}
                    />
                  )}
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

const styles = (colors: Record<string, string>) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      borderRadius: borderRadius.xl,
      paddingHorizontal: paddingTokens.xl,
      height: 50,
      backgroundColor:
        colors.textInputBgColor ??
        colors['app-input-bg'] ??
        colors['app-bg-paper'],
    },
    containerError: {
      backgroundColor: colors['app-input-bg-error'],
    },
    icon: {
      marginRight: marginTokens.md,
    },
    text: {
      flex: 1,
      fontSize: typography.fontSize.lg,
      color: colors['app-input-text'],
      // remove hardcoded fontFamily; let app typography/global font decide
    },
    placeholder: {
      // replaced hardcoded fallback colors
      color: colors['app-input-placeholder'] ?? colors.placeHolderColor,
    },
    chevron: {
      marginLeft: marginTokens.sm,
    },
    errorContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: marginTokens.xs,
      paddingHorizontal: paddingTokens.xs,
    },
    errorText: {
      color: colors['app-input-border-error'],
      fontSize: typography.fontSize.sm,
      marginLeft: marginTokens.sm,
      marginTop: marginTokens.xs,
    },
    modalOverlay: {
      flex: 1,
      // replaced hardcoded rgba(0,0,0,0.4)
      backgroundColor: colors.overlay ?? '#00000033',
      justifyContent: 'center',
      paddingHorizontal: marginTokens.lg,
    },
    modalContent: {
      backgroundColor: colors['app-bg'],
      borderRadius: borderRadius.lg,
      maxHeight: 320,
    },
    optionsScroll: {
      maxHeight: 320,
    },
    optionRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingVertical: paddingTokens.lg,
      paddingHorizontal: paddingTokens.xl,
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor:
        colors['app-border-subtle'] ?? colors['app-input-border'],
    },
    optionText: {
      fontSize: typography.fontSize.base,
      color: colors['app-input-text'],
    },
  });

export default Dropdown;
