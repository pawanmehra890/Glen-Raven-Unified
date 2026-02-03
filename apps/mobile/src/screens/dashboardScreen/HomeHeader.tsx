
import { ChatBox } from '@/assets/icons';
import { useTheme } from '@glen-raven/ui/themes';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { borderRadius, typography, padding, margin } from '@glen-raven/ui';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const { fontSize, fontWeight } = typography;

const HomeHeader = () => {
    const { colors } = useTheme();
    const dynamicStyles = styles(colors);
    return (
        <View style={dynamicStyles.container}>
            <View style={dynamicStyles.topRow}>
                <View style={dynamicStyles.locationContainer}>
                    <Text style={dynamicStyles.deliverToText}>Deliver to:</Text>
                    <Text style={dynamicStyles.locationText}>4444403, Miami</Text>
                </View>
                <LinearGradient
                    colors={['#FF3D71', '#F7941D']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={dynamicStyles.plusBadge}
                >
                    <Text style={dynamicStyles.plusBadgeText}>Trivantage Plus</Text>
                </LinearGradient>
            </View>

            <View style={dynamicStyles.searchRow}>
                <View style={dynamicStyles.searchContainer}>
                    <Ionicons name="search-outline" size={20} color={colors['app-button-text-dark']} style={dynamicStyles.searchIcon} />
                    <TextInput
                        placeholder="Search Products..."
                        placeholderTextColor={colors['app-button-text-dark']}
                        style={dynamicStyles.searchInput}
                    />
                </View>
                <TouchableOpacity style={dynamicStyles.filterButton}>
                    <ChatBox />
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = (colors: any) => StyleSheet.create({
    container: {
        marginHorizontal: margin.md,
        paddingTop: padding.md,
        backgroundColor: colors['app-bg'],
    },
    topRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: margin.md,
    },
    locationContainer: {
        flexDirection: 'column',
    },
    deliverToText: {
        fontSize: fontSize.xs,
        color: colors['app-button-text-dark'],

    },
    locationText: {
        fontSize: fontSize.sm,
        fontWeight: fontWeight.bold,
        color: colors['app-button-text-dark'],
    },
    plusBadge: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
    },
    plusBadgeText: {
        color: colors['app-bg'],
        fontSize: fontSize.xs,
        fontWeight: fontWeight.bold,
    },
    searchRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    searchContainer: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors['app-bg-paper'],
        borderTopLeftRadius: borderRadius.md,
        borderBottomLeftRadius: borderRadius.md,
        borderTopRightRadius: borderRadius.md,
        borderBottomRightRadius: borderRadius.md,
        paddingHorizontal: padding.md,
        height: 44,
        borderWidth: borderRadius.xss,
        borderColor: colors['input-placeholder'],
    },
    searchIcon: {
        marginRight: margin.md,
    },
    searchInput: {
        flex: 1,
        fontSize: fontSize.sm,
        color: colors['app-button-text-dark'],
    },
    filterButton: {
        width: 44,
        height: 44,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: borderRadius.md,
        borderTopLeftRadius: borderRadius.md,
        borderBottomLeftRadius: borderRadius.md,
        borderTopRightRadius: borderRadius.md,
        borderBottomRightRadius: borderRadius.md,
        backgroundColor: colors['app-bg-paper'],
        borderWidth: borderRadius.xss,
        borderColor: colors['input-placeholder'],
    },
});

export default HomeHeader;
