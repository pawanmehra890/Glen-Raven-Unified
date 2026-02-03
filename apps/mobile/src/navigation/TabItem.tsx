import { useTheme } from '@glen-raven/ui/themes';
import React from 'react';
import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Animated, { useAnimatedStyle, withTiming } from 'react-native-reanimated';
import Svg, { Defs, Polygon, Stop, LinearGradient as SvgGradient } from 'react-native-svg';

const { width } = Dimensions.get('window');
const TAB_WIDTH = (width - 40) / 4; // Assuming 4 tabs and 20 padding on each side

interface TabItemProps {
    label: string;
    isFocused: boolean;
    onPress: () => void;
    onLongPress: () => void;
    icon: React.ElementType;
    badgeCount?: number;
}

const TabItem: React.FC<TabItemProps> = ({
    label,
    isFocused,
    onPress,
    onLongPress,
    icon: Icon,
    badgeCount,
}) => {
    const { colors } = useTheme();
    const animatedSpotlightStyle = useAnimatedStyle(() => {
        return {
            opacity: withTiming(isFocused ? 1 : 0, { duration: 500 }),
        };
    });

    const animatedTopBarStyle = useAnimatedStyle(() => {
        return {
            width: withTiming(isFocused ? 45 : 0, { duration: 300 }),
            opacity: withTiming(isFocused ? 1 : 0, { duration: 300 }),
        }
    })
    const dynamicStyles = styles(colors);
    return (
        <TouchableOpacity
            accessibilityRole="button"
            accessibilityState={isFocused ? { selected: true } : {}}
            onPress={onPress}
            onLongPress={onLongPress}
            style={dynamicStyles.container}
            activeOpacity={0.7}
        >

            <Animated.View style={[dynamicStyles.topBar, animatedTopBarStyle]} />

            {/* Spotlight glow effect */}
            <Animated.View style={[dynamicStyles.spotlightContainer, animatedSpotlightStyle]}>
                <Svg height="100%" width="100%">
                    <Defs>
                        <SvgGradient id="grad" x1="50%" y1="0%" x2="50%" y2="100%">
                            <Stop offset="0%" stopColor="#3b82f6" stopOpacity="0.5" />
                            <Stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
                        </SvgGradient>
                    </Defs>
                    <Polygon
                        points={`${TAB_WIDTH * 0.24},0 ${TAB_WIDTH * 0.69},0 ${TAB_WIDTH},50 0,50`}
                        fill="url(#grad)"
                    />
                </Svg>
            </Animated.View>

            <View style={dynamicStyles.content}>
                <View style={dynamicStyles.iconWrapper}>
                    <Icon
                        width={22}
                        height={22}
                        // fill={isFocused ? COLORS.white : 'rgba(255, 255, 255, 0.4)'}
                        stroke={isFocused ? colors['app-bg'] : 'rgba(255, 255, 255, 0.4)'}
                        color={isFocused ? colors['app-bg'] : 'rgba(255, 255, 255, 0.4)'}
                    />
                    {/* {badgeCount !== undefined && badgeCount > 0 && (
                        <View style={styles.badge}>
                            <Text style={styles.badgeText}>{badgeCount}</Text>
                        </View>
                    )} */}
                </View>

                <Text style={[
                    dynamicStyles.label,
                    { color: isFocused ? colors['app-bg'] : 'rgba(255, 255, 255, 0.4)' }
                ]}>
                    {label}
                </Text>
            </View>
        </TouchableOpacity>
    );
};

const styles = (colors: any) => StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        height: 55,

    },
    topBar: {
        position: 'absolute',
        top: 0,
        height: 3,
        backgroundColor: colors['app-bg'],
        borderBottomLeftRadius: 3,
        borderBottomRightRadius: 3,
        shadowColor: colors['app-bg'],
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.8,
        shadowRadius: 5,
    },
    spotlightContainer: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
    },
    content: {
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1,
    },
    iconWrapper: {
        height: 25,
        justifyContent: 'center',
        marginBottom: 2,
    },
    label: {
        fontSize: 11,
        fontWeight: '600',
        marginTop: 2,
    },
    badge: {
        position: 'absolute',
        right: -8,
        top: -4,
        backgroundColor: '#ef4444',
        borderRadius: 9,
        minWidth: 18,
        height: 18,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#020617',
    },
    badgeText: {
        color: 'white',
        fontSize: 9,
        fontWeight: 'bold',
        paddingHorizontal: 2,
    },
});

export default TabItem;
