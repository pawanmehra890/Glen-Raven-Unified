import { useTheme } from '@glen-raven/ui/themes';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNetworkStatus } from '@/src/hooks/useNetworkStatus';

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

const styles = (colors: any) => StyleSheet.create({
    container: {
        backgroundColor: colors['app-status-error'],
        paddingVertical: 10,
        paddingHorizontal: 16,
        position: 'absolute',
        top: 0,
        width: '100%',
        zIndex: 9999,
        alignItems: 'center',
        justifyContent: 'center',
    },
    text: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '600',
    },
});

export default OfflineNotice;
