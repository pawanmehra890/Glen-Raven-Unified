import React from 'react';
import { Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from '@glen-raven/ui/themes';

type Props = {
  label: string;
  active?: boolean;
  onPress?: () => void;
};

const FilterChip: React.FC<Props> = ({ label, active, onPress }) => {
  const { colors, responsive } = useTheme();
  const dynamicStyles = styles(colors, responsive);
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[dynamicStyles.chip, active && dynamicStyles.activeChip]}
    >
      <Text
        style={[
          dynamicStyles.text,
          active ? dynamicStyles.activeText : dynamicStyles.text,
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
};

export default FilterChip;

const styles = (colors: any, r: any) =>
  StyleSheet.create({
    chip: {
      paddingHorizontal: r?.padding?.md ?? 14,
      paddingVertical: r?.padding?.sm ?? 8,
      borderRadius: 10,
      backgroundColor: colors['app-secondary'],
      marginRight: r?.margin?.sm ?? 8,
    },
    activeChip: {
      backgroundColor: colors['app-button-primary-dark'],
    },
    text: {
      fontSize: r?.typography?.fontSize?.sm ?? 14,
      fontWeight: r?.typography?.fontWeight?.medium ?? '500',
      color: colors.foreground,
    },
    activeText: {
      color: '#fff',
    },
  });
