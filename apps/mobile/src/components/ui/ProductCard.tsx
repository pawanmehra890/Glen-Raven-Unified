import { AsslistIcon, Wishlist } from '@/assets/icons';
import { useTheme, useIconSize } from '@glen-raven/ui/themes';
import { Image } from 'expo-image';
import { borderRadius } from '@glen-raven/ui';
import { useAuthStore } from '@glen-raven/shared';
import React from 'react';
import {
  PixelRatio,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import type { ResponsiveTokens } from '@glen-raven/ui';

function rs(value: number, scale: number): number {
  return PixelRatio.roundToNearestPixel(value * scale);
}

interface ProductCardProps {
  id: string;
  title: string;
  price: string;
  image: any;
  hasPlusBadge?: boolean;
  hasNewArrivalBadge?: boolean;
  flag: boolean;
}

const ProductCard: React.FC<ProductCardProps> = ({
  id,
  title,
  price,
  image,
  hasPlusBadge,
  flag,
}) => {
  const { colors, responsive } = useTheme();
  const { isGuest } = useAuthStore();
  const iconSize = useIconSize('md');
  const dynamicStyles = styles(colors, responsive);
  return (
    <View
      style={[
        dynamicStyles.container,
        flag ? dynamicStyles.containerHorizontal : null,
      ]}
    >
      <View style={dynamicStyles.imageContainer}>
        <Image source={image} style={dynamicStyles.image} contentFit="cover" />

        {hasPlusBadge && (
          <View style={dynamicStyles.plusBadge}>
            <Text style={dynamicStyles.plusBadgeText}>Trivantage Plus</Text>
          </View>
        )}

        <View style={dynamicStyles.overlayButtonsContainer}>
          <TouchableOpacity style={dynamicStyles.overlayButton}>
            <Wishlist width={iconSize} height={iconSize} />
          </TouchableOpacity>
          <TouchableOpacity style={dynamicStyles.overlayButton}>
            <AsslistIcon width={iconSize} height={iconSize} />
          </TouchableOpacity>
        </View>
      </View>

      <View style={dynamicStyles.infoContainer}>
        <Text style={dynamicStyles.productId}>{id}</Text>
        <Text style={dynamicStyles.productTitle}>{title}</Text>
        <View style={dynamicStyles.priceContainer}>
          <Text style={dynamicStyles.productPrice}>
            {price} <Text style={dynamicStyles.uomText}>/yard</Text>
          </Text>
        </View>

        <TouchableOpacity style={dynamicStyles.addToCartButton}>
          <Text style={dynamicStyles.addToCartText}>
            {isGuest ? 'Login for Price' : 'ADD TO CART +'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = (colors: any, r: ResponsiveTokens) => {
  const scale = r.scaleFactor;
  return StyleSheet.create({
    container: {
      backgroundColor: colors['app-bg'],
      borderRadius: rs(20, scale),
      marginRight: r.margin.md,
      overflow: 'hidden',
      borderWidth: 1,
      borderColor: '#F0F2F5',
      padding: r.padding.sm,
      marginBottom: r.margin.md,
    },
    containerHorizontal: {
      width: '48%',
      minWidth: rs(160, scale),
      maxWidth: rs(280, scale),
    },
    imageContainer: {
      height: rs(150, scale),
      width: '100%',
      position: 'relative',
      backgroundColor: '#F0F2F5',
      borderRadius: rs(20, scale),
      overflow: 'hidden',
    },
    image: {
      height: '100%',
      width: '100%',
    },
    plusBadge: {
      position: 'absolute',
      top: r.padding.xl,
      left: 0,
      backgroundColor: colors['destructive-foreground'],
      paddingHorizontal: r.padding.md,
      paddingVertical: r.padding.xs,
      borderTopRightRadius: borderRadius.md,
      borderBottomRightRadius: borderRadius.md,
    },
    plusBadgeText: {
      color: colors['app-bg'],
      fontSize: r.typography.fontSize.xs,
      fontWeight: r.typography.fontWeight.bold,
    },
    overlayButtonsContainer: {
      position: 'absolute',
      bottom: 0,
      right: 0,
      flexDirection: 'row',
      backgroundColor: colors['app-bg'],
      borderRadius: rs(16, scale),
      padding: r.padding.xs,
      paddingHorizontal: r.padding.sm,
      paddingVertical: r.padding.sm,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: rs(4, scale),
      elevation: 3,
    },
    overlayButton: {
      width: rs(28, scale),
      height: rs(28, scale),
      borderRadius: borderRadius.md,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: '#E5E7EB',
      marginLeft: r.margin.xs,
    },
    infoContainer: {
      width: '100%',
      paddingVertical: r.padding.md,
      paddingHorizontal: r.padding.md,
    },
    productId: {
      fontSize: r.typography.fontSize.sm,
      fontWeight: r.typography.fontWeight.semibold,
      color: colors['app-button-primary-dark'],
    },
    productTitle: {
      width: '100%',
      fontSize: r.typography.fontSize.sm,
      color: colors['app-button-primary-dark'],
      fontWeight: r.typography.fontWeight.semibold,
      marginBottom: r.margin.sm,
    },
    priceContainer: {
      marginBottom: r.margin.md,
    },
    productPrice: {
      fontSize: r.typography.fontSize.sm,
      fontWeight: r.typography.fontWeight.bold,
      color: '#000',
    },
    uomText: {
      fontSize: r.typography.fontSize.xs,
      fontWeight: r.typography.fontWeight.normal,
      color: colors['text-muted'] || '#666',
    },
    addToCartButton: {
      backgroundColor: colors['app-button-primary-dark'],
      height: rs(35, scale),
      borderRadius: borderRadius.lg,
      justifyContent: 'center',
      alignItems: 'center',
      width: '100%',
    },
    addToCartText: {
      color: colors['app-bg'],
      fontSize: r.typography.fontSize.sm,
      fontWeight: r.typography.fontWeight.semibold,
    },
  });
};

export default ProductCard;
