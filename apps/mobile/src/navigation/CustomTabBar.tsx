// import { CartIcon, HomeIcon, ShoppingBagIcon, UserProfileIcon } from '@/assets/icons';
import { CartIcon, HomeIcon, SHoppingBagGreyIcon, UserProfileIcon } from '@/assets/icons';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import React from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import TabItem from './TabItem';

const CustomTabBar: React.FC<BottomTabBarProps> = ({ state, descriptors, navigation }) => {
    const insets = useSafeAreaInsets();

    return (
        <View style={[styles.wrapper, { paddingBottom: Math.max(insets.bottom, 15) }]}>
            <View style={styles.container}>
                {state.routes.map((route, index) => {
                    const { options } = descriptors[route.key];
                    const label =
                        options.tabBarLabel !== undefined
                            ? (options.tabBarLabel as string)
                            : options.title !== undefined
                                ? options.title
                                : route.name;

                    const isFocused = state.index === index;

                    const onPress = () => {
                        const event = navigation.emit({
                            type: 'tabPress',
                            target: route.key,
                            canPreventDefault: true,
                        });

                        if (!isFocused && !event.defaultPrevented) {
                            navigation.navigate(route.name, route.params);
                        }
                    };

                    const onLongPress = () => {
                        navigation.emit({
                            type: 'tabLongPress',
                            target: route.key,
                        });
                    };

                    const getIconName = (name: string) => {
                        switch (name) {
                            case 'index': return HomeIcon;
                            case 'shop': return SHoppingBagGreyIcon;
                            case 'cart': return CartIcon;
                            case 'account': return UserProfileIcon;
                            default: return HomeIcon;
                        }
                    };

                    return (
                        <TabItem
                            key={route.key}
                            label={label}
                            isFocused={isFocused}
                            onPress={onPress}
                            onLongPress={onLongPress}
                            icon={getIconName(route.name)}
                            badgeCount={route.name === 'cart' ? 2 : undefined}
                        />
                    );
                })}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    wrapper: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: 'transparent',
        paddingHorizontal: '5%',
        height: 70,

    },
    container: {
        flexDirection: 'row',
        height: 55,
        backgroundColor: '#020617', // Deep navy
        borderRadius: 40,
        paddingHorizontal: 10,

        alignItems: 'center',
        justifyContent: 'space-around',
        ...Platform.select({
            ios: {
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 10 },
                shadowOpacity: 0.4,
                shadowRadius: 15,
            },
            android: {
                elevation: 10,
            },
        }),
        overflow: 'hidden',
    },
});

export default CustomTabBar;
