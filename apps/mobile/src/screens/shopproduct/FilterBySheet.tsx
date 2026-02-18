import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import BottomSheet from '@/src/components/ui/BottomSheet';
import FilterBy from '@/src/screens/productlist/components/FilterBy';

export interface FilterBySheetProps {
  visible: boolean;
  onClose: () => void;
  onApply: (filters: Record<string, unknown>) => void;
}

const FilterBySheet: React.FC<FilterBySheetProps> = ({
  visible,
  onClose,
  onApply,
}) => {
  const handleApply = (filters: Record<string, unknown>) => {
    onApply(filters);
    onClose();
  };

  return (
    <BottomSheet
      visible={visible}
      onClose={onClose}
      title="Filter By"
      showHandle={true}
      handleColor="#626262"
      maxHeightPct={0.78}
      closeOnBackdropPress={true}
    >
      <View style={styles.content}>
        <FilterBy onApply={handleApply} onReset={() => {}} />
      </View>
    </BottomSheet>
  );
};

export default FilterBySheet;

const styles = StyleSheet.create({
  content: {
    flex: 1,
    minHeight: 400,
  },
});
