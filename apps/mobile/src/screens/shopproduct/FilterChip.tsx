import React from 'react';
import { Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from '@glen-raven/ui/themes';

type Props = {
  label: string;
  active?: boolean;
};

const FilterChip: React.FC<Props> = ({ label, active }) => {
  const { colors } = useTheme();
  const dynamicStyles = styles(colors);
  return (
    <TouchableOpacity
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

const styles = (colors: any) =>
  StyleSheet.create({
    chip: {
      paddingHorizontal: 14,
      paddingVertical: 8,
      borderRadius: 10,
      backgroundColor: colors['app-secondary'],
      marginRight: 8,
    },
    activeChip: {
      backgroundColor: colors['app-button-primary-dark'],
    },
    text: {
      fontSize: 13,
      fontWeight: '500',
      color: colors.foreground,
    },
    activeText: {
      color: '#fff',
    },
  });
