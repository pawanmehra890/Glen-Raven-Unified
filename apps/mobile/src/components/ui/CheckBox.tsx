import { useTheme } from '@glen-raven/ui/themes';
import { typography, borderRadius } from '@glen-raven/ui/themes/tokens';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import React from 'react';

import {
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';

export interface CheckBoxProps {
  value: boolean;
  onValueChange: (value: boolean) => void;
  label?: string;
  containerStyle?: ViewStyle;
  labelStyle?: TextStyle;
}

export const CheckBox: React.FC<CheckBoxProps> = ({
  value,
  onValueChange,
  label,
  containerStyle,
  labelStyle,
}) => {
  const { colors } = useTheme();
  const dynamicStyles = styles(colors);

  return (
    <TouchableOpacity
      style={[dynamicStyles.container, containerStyle]}
      onPress={() => onValueChange(!value)}
      activeOpacity={0.7}
    >
      <View
        style={[dynamicStyles.checkbox, value && dynamicStyles.checkboxChecked]}
      >
        {value && <FontAwesome name="check" size={12} color="#FFFFFF" />}
      </View>
      {label && <Text style={[dynamicStyles.label, labelStyle]}>{label}</Text>}
    </TouchableOpacity>
  );
};

const styles = (colors: any) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    checkbox: {
      width: 16,
      height: 16,
      borderRadius: borderRadius.sm,
      borderWidth: 1.5,
      borderColor: colors['app-checkbox-border'],
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: '#FFFFFF',
    },
    checkboxChecked: {
      backgroundColor: colors['app-checkbox-bg-checked'],
      borderColor: colors['app-checkbox-bg-checked'],
    },
    label: {
      marginLeft: 3,
      fontSize: typography.fontSize.xs,
      color: colors['app-checkbox-label'],
      fontWeight: typography.fontWeight.medium,
    },
  });

export default CheckBox;
