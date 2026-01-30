import { useTheme } from '@glen-raven/ui/themes';
import { useNetworkStatus } from '@glen-raven/shared/hooks';
import { typography, padding } from '@glen-raven/ui/themes/tokens';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export const OfflineNotice: React.FC = () => {
  const { colors } = useTheme();
  const isConnected = useNetworkStatus();
  const insets = useSafeAreaInsets();
  const dynamicStyles = styles(colors);

  if (isConnected !== false) {
    return null;
  }

  return (
    <View style={[dynamicStyles.container, { paddingTop: insets.top }]}>
      <Text style={dynamicStyles.text}>No Internet Connection</Text>
    </View>
  );
};

const styles = (colors: any) =>
  StyleSheet.create({
    container: {
      backgroundColor: colors['app-status-error'],
      paddingVertical: padding.md,
      paddingHorizontal: padding.xl,
      position: 'absolute',
      top: 0,
      width: '100%',
      zIndex: 9999,
      alignItems: 'center',
      justifyContent: 'center',
    },
    text: {
      color: '#FFFFFF',
      fontSize: typography.fontSize.sm,
      fontWeight: typography.fontWeight.medium,
    },
  });

export default OfflineNotice;
