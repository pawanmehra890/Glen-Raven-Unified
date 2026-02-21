import { AsslistIcon, Wishlist } from '@/assets/icons';
import { useTheme, useResponsive, useIconSize } from '@glen-raven/ui/themes';
import { Image } from 'expo-image';
import { borderRadius } from '@glen-raven/ui';
import { useAuthStore } from '@glen-raven/shared';
import React from 'react';
import {
  PixelRatio,
  Pressable,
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
  offer?: string;
  /** When true, card has no right margin so it fills grid cell; use in 2-column grids */
  inGrid?: boolean;
  onPress?: () => void;
  onCardPress?: () => void;
}

const formatProductId = (id: string) =>
  typeof id === 'string' && id.trim()
    ? id.startsWith('#')
      ? id
      : `#${id}`
    : '—';

const ProductCard: React.FC<ProductCardProps> = ({
  id,
  title,
  price,
  image,
  hasPlusBadge,
  hasNewArrivalBadge,
  flag,
  offer,
  inGrid,
  onPress,
  onCardPress,
}) => {
  const { colors, responsive } = useTheme();
  const { isTablet } = useResponsive();
  const { isGuest } = useAuthStore();
  const iconSize = useIconSize('md');
  const dynamicStyles = styles(colors, responsive, isTablet);
  const displayId = formatProductId(id ?? '');
  const displayTitle = typeof title === 'string' && title.trim() ? title : '—';
  const displayPrice = isGuest
    ? 'Login for Price'
    : typeof price === 'string' && price.trim()
      ? price
      : '—';

  const cardContent = (
    <>
      <View style={dynamicStyles.imageContainer}>
        <Image source={image} style={dynamicStyles.image} contentFit="cover" />

        {hasPlusBadge && (
          <View style={dynamicStyles.plusBadge}>
            <Text style={dynamicStyles.plusBadgeText}>Trivantage Plus</Text>
          </View>
        )}
        {hasNewArrivalBadge && !hasPlusBadge && (
          <View style={dynamicStyles.newArrivalBadge}>
            <Text style={dynamicStyles.plusBadgeText}>New Arrival</Text>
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
        <Text style={dynamicStyles.productId}>{displayId}</Text>
        <Text
          style={dynamicStyles.productTitle}
          numberOfLines={3}
          ellipsizeMode="tail"
        >
          {displayTitle}
        </Text>
        <View style={dynamicStyles.priceContainer}>
          <Text style={dynamicStyles.productPrice}>
            {displayPrice}
            {!isGuest && <Text style={dynamicStyles.uomText}> /yard</Text>}
          </Text>
          {!isGuest && offer ? (
            <Text
              style={dynamicStyles.offerText}
              numberOfLines={1}
              ellipsizeMode="tail"
            >
              {offer} <Text style={dynamicStyles.priceCut}>$12,340</Text>
            </Text>
          ) : null}
        </View>
        <TouchableOpacity
          style={dynamicStyles.addToCartButton}
          activeOpacity={0.85}
          onPress={e => {
            e?.stopPropagation?.();
            onPress?.();
          }}
        >
          <Text style={dynamicStyles.addToCartText} numberOfLines={1}>
            {isGuest ? 'Login for Price' : 'ADD TO CART +'}
          </Text>
        </TouchableOpacity>
      </View>
    </>
  );

  const containerStyle = [
    dynamicStyles.container,
    flag ? dynamicStyles.containerHorizontal : null,
    inGrid ? dynamicStyles.containerInGrid : null,
  ];

  if (onCardPress) {
    return (
      <Pressable
        onPress={onCardPress}
        style={({ pressed }) => [
          containerStyle,
          pressed && dynamicStyles.pressed,
        ]}
      >
        {cardContent}
      </Pressable>
    );
  }

  return <View style={containerStyle}>{cardContent}</View>;
};

const styles = (colors: any, r: ResponsiveTokens, isTablet?: boolean) => {
  const scale = r.scaleFactor;
  const imageHeight = isTablet ? rs(200, scale) : rs(150, scale);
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
    containerInGrid: {
      marginRight: 0,
      width: '100%',
    },
    pressed: {
      opacity: 0.92,
    },
    imageContainer: {
      height: imageHeight,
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
      backgroundColor:
        colors['trivantage-bg'] ?? colors['destructive-foreground'],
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
    newArrivalBadge: {
      position: 'absolute',
      top: r.padding.xl,
      left: 0,
      backgroundColor: colors['new-arrival-bg'] ?? '#22c55e',
      paddingHorizontal: r.padding.md,
      paddingVertical: r.padding.xs,
      borderTopRightRadius: borderRadius.md,
      borderBottomRightRadius: borderRadius.md,
    },
    overlayButtonsContainer: {
      position: 'absolute',
      bottom: 0,
      right: 0,
      flexDirection: 'row',
      backgroundColor: colors['app-bg'],
      borderTopLeftRadius: rs(16, scale),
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
      width: rs(30, scale),
      height: rs(30, scale),
      borderRadius: borderRadius.md,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: '#E5E7EB',
      marginLeft: r.margin.xs,
      marginRight: r.margin.xs,
    },
    infoContainer: {
      width: '100%',
      paddingVertical: r.padding.md,
      paddingHorizontal: r.padding.md,
    },
    productId: {
      fontSize: isTablet
        ? r.typography.fontSize.base
        : r.typography.fontSize.sm,
      fontWeight: r.typography.fontWeight.semibold,
      color: colors['app-button-primary-dark'],
    },
    productTitle: {
      width: '100%',
      fontSize: isTablet
        ? r.typography.fontSize.base
        : r.typography.fontSize.sm,
      color: colors['app-button-primary-dark'],
      fontWeight: r.typography.fontWeight.semibold,
      marginBottom: r.margin.sm,
    },
    priceContainer: {
      marginBottom: r.margin.md,
    },
    productPrice: {
      fontSize: isTablet
        ? r.typography.fontSize.base
        : r.typography.fontSize.sm,
      fontWeight: r.typography.fontWeight.bold,
      color: '#000',
    },
    uomText: {
      fontSize: r.typography.fontSize.xs,
      fontWeight: r.typography.fontWeight.normal,
      color: colors['text-muted'] || '#666',
    },
    offerText: {
      fontSize: isTablet ? r.typography.fontSize.sm : r.typography.fontSize.xs,
      fontWeight: r.typography.fontWeight.bold,
      color: colors['new-arrival-bg'] ?? '#22c55e',
      marginTop: r.margin.xs,
    },
    priceCut: {
      fontSize: r.typography.fontSize.xs,
      fontWeight: r.typography.fontWeight.normal,
      color: colors['text-muted'] || '#666',
      textDecorationLine: 'line-through',
    },
    addToCartButton: {
      backgroundColor: colors['app-button-primary-dark'],
      height: isTablet ? rs(42, scale) : rs(35, scale),
      borderRadius: borderRadius.lg,
      justifyContent: 'center',
      alignItems: 'center',
      width: '100%',
    },
    addToCartText: {
      color: colors['app-bg'],
      fontSize: isTablet
        ? r.typography.fontSize.base
        : r.typography.fontSize.sm,
      fontWeight: r.typography.fontWeight.semibold,
    },
  });
};

export default ProductCard;
