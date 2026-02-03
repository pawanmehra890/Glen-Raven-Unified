import { AsslistIcon, Wishlist } from '@/assets/icons';
import { useTheme } from '@glen-raven/ui/themes';
import { Image } from 'expo-image';
import { borderRadius, typography, padding, margin } from '@glen-raven/ui';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { fontSize, fontWeight } = typography;

interface ProductCardProps {
    id: string;
    title: string;
    price: string;
    image: any;
    hasPlusBadge?: boolean;
    hasNewArrivalBadge?: boolean;
    flag: boolean
}

const ProductCard: React.FC<ProductCardProps> = ({
    id,
    title,
    price,
    image,
    hasPlusBadge,
    hasNewArrivalBadge,
    flag
}) => {
    const { colors } = useTheme();
    const dynamicStyles = styles(colors);
    return (
        <View style={[dynamicStyles.container, flag ? { width: '14%' } : { width: '98%' }]}>
            <View style={dynamicStyles.imageContainer}>
                <Image
                    source={image}
                    style={dynamicStyles.image}
                    contentFit="cover"
                />

                {hasPlusBadge && (
                    <View style={dynamicStyles.plusBadge}>
                        <Text style={dynamicStyles.plusBadgeText}>Trivantage Plus</Text>
                    </View>
                )}

                {hasNewArrivalBadge && (
                    <View style={dynamicStyles.newArrivalBadge}>
                        <Text style={dynamicStyles.newArrivalBadgeText}>New Arrival</Text>
                    </View>
                )}

                <View style={dynamicStyles.imageOverlayButtons}>
                    <TouchableOpacity style={dynamicStyles.overlayButton}>
                        <AsslistIcon />
                    </TouchableOpacity>
                    <TouchableOpacity style={dynamicStyles.overlayButton}>
                        <Wishlist />
                    </TouchableOpacity>
                </View>
            </View>

            <View style={dynamicStyles.infoContainer}>
                <Text style={dynamicStyles.productId}>{id}</Text>
                <Text style={dynamicStyles.productTitle} numberOfLines={3}>{title}</Text>
                <Text style={dynamicStyles.productPrice}>{price}</Text>

                <TouchableOpacity style={dynamicStyles.addToCartButton}>
                    <Text style={dynamicStyles.addToCartText}>ADD TO CART +</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = (colors: any) => StyleSheet.create({
    container: {
        // width: '100%',
        backgroundColor: colors['app-bg'],
        borderRadius: borderRadius.md,
        marginRight: margin.md,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: '#F0F2F5',
        padding: padding.md

    },
    imageContainer: {
        height: 150,
        width: '100%',
        position: 'relative',
        backgroundColor: '#F0F2F5',
    },
    image: {
        height: '100%',
        width: '100%',
    },
    plusBadge: {
        position: 'absolute',
        top: 10,
        left: 0,
        backgroundColor: colors['destructive-foreground'],
        paddingHorizontal: padding.sm,
        paddingVertical: padding.xs,
        borderTopRightRadius: borderRadius.sm,
        borderBottomRightRadius: borderRadius.sm,
    },
    plusBadgeText: {
        color: colors['app-bg'],
        fontSize: fontSize.xs,
        fontWeight: fontWeight.bold,
    },
    newArrivalBadge: {
        position: 'absolute',
        top: 10,
        left: 0,
        backgroundColor: colors['destructive-foreground'],
        paddingHorizontal: padding.sm,
        paddingVertical: padding.xs,
        borderTopRightRadius: borderRadius.sm,
        borderBottomRightRadius: borderRadius.sm,
    },
    newArrivalBadgeText: {
        color: colors['app-bg'],
        fontSize: fontSize.xs,
        fontWeight: fontWeight.bold,
    },
    imageOverlayButtons: {
        position: 'absolute',
        bottom: 1,
        right: 1,
        flexDirection: 'row',
        gap: 4,
    },
    overlayButton: {
        width: 28,
        height: 28,
        backgroundColor: '#DADADA',
        borderRadius: borderRadius.md,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    infoContainer: {
        padding: padding.md,
    },
    productId: {
        fontSize: fontSize.xs,
        fontWeight: fontWeight.bold,
        color: colors['app-button-text-dark'],
        marginBottom: margin.md,
    },
    productTitle: {
        fontSize: fontSize.xs,
        color: colors['app-button-text-dark'],
        lineHeight: 14,
        marginBottom: margin.md,
        height: 42,
    },
    productPrice: {
        fontSize: fontSize.xs,
        fontWeight: fontWeight.bold,
        color: colors['app-button-text-dark'],
        marginBottom: margin.md,
    },
    addToCartButton: {
        backgroundColor: '#001A4D',
        height: 32,
        borderRadius: borderRadius.md,
        justifyContent: 'center',
        alignItems: 'center',
    },
    addToCartText: {
        color: colors['app-bg'],
        fontSize: fontSize.xs,
        fontWeight: fontWeight.bold,
    },
});

export default ProductCard;
