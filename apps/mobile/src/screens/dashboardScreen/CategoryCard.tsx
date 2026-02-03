import { useTheme } from '@glen-raven/ui/themes';
import { Image } from 'expo-image';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { borderRadius, typography, padding, margin } from '@glen-raven/ui';

interface CategoryCardProps {
    title: string;
    subtitle: string;
    badgeText?: string;
    image: any;
    isSmall?: boolean;
}
const { fontSize, fontWeight } = typography;

const CategoryCard: React.FC<CategoryCardProps> = ({ title, subtitle, badgeText, image, isSmall }) => {
    const { colors } = useTheme();
    const dynamicStyles = styles(colors);
    return (
        <View style={[dynamicStyles.container, isSmall && dynamicStyles.smallContainer]}>
            <Image source={image} style={dynamicStyles.bgImage} contentFit="cover" />
            <View style={dynamicStyles.overlay}>
                <Text style={dynamicStyles.title}>{title}</Text>
                <Text style={dynamicStyles.subtitle}>{subtitle}</Text>
                {badgeText && (
                    <TouchableOpacity style={dynamicStyles.badge}>
                        <Text style={dynamicStyles.badgeText}>{badgeText}</Text>
                    </TouchableOpacity>
                )}
            </View>
        </View>
    );
};


const styles = (colors: any) => StyleSheet.create({
    container: {
        height: 100,
        borderRadius: borderRadius.md,
        overflow: 'hidden',
        flex: 1,
    },
    smallContainer: {
        marginHorizontal: 0,
    },
    bgImage: {
        width: '100%',
        height: '100%',
        position: 'absolute',
    },
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.3)',
        padding: 12,
        justifyContent: 'flex-start',
    },
    title: {
        color: colors['app-bg'],
        fontSize: fontSize.xs,
        fontWeight: fontWeight.bold,
        marginBottom: 2,
    },
    subtitle: {
        color: colors['app-bg'],
        fontSize: fontSize.xs,
        marginBottom: margin.sm,
    },
    badge: {
        backgroundColor: colors['app-bg'],
        paddingHorizontal: padding.sm,
        paddingVertical: padding.xs,
        marginVertical: margin.md,
        borderRadius: borderRadius.md,
        alignSelf: 'flex-start',
    },
    badgeText: {
        color: '#D1204E',
        fontSize: fontSize.xs,
        fontWeight: fontWeight.bold,
    },
});

export default CategoryCard;
