import { AsslistIcon } from '@/assets/icons';
import { useTheme, useIconSize, useResponsive } from '@glen-raven/ui/themes';
import { Image } from 'expo-image';
import { borderRadius } from '@glen-raven/ui';
import { useAuthStore } from '@glen-raven/shared';
import React, { useState } from 'react';
import {
  PixelRatio,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';

import BottomSheet from '../BottomSheet';
import MyListView from '../MyListView';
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
  hasNewBadge?: boolean;
  hasNewArrivalBadge?: boolean;
  flag: boolean;
  offer?: string;
  handleAddToMyList?: (listId: string) => void;
  onPress?: () => void; // keeping this as ADD TO CART press (as your existing usage)
  mockLists?: any;
}

const ProductCard: React.FC<ProductCardProps> = ({
  id,
  title,
  price,
  image,
  hasPlusBadge,
  hasNewBadge,
  flag,
  offer,
  mockLists,
  handleAddToMyList,
  onPress,
}) => {
  const { colors, responsive } = useTheme();
  const { isGuest } = useAuthStore();
  const { isTablet } = useResponsive();
  const iconSize = useIconSize('md');
  const dynamicStyles = styles(colors, responsive, isTablet);
  const [isAddressSheetOpen, setIsAddressSheetOpen] = useState(false);
  const router = useRouter();

  const onCloseAddressSheet = () => {
    setIsAddressSheetOpen(false);
  };

  const handleCardPress = () => {
    // Navigate to product details when user taps anywhere on the card
    // (adds productId as query param; safe even if your route ignores it)
    router.push({
      pathname: '/productdetails',
      params: { productId: id },
    } as any);
  };

  const handleWishlistPress = (e?: any) => {
    // Prevent card press when tapping wishlist button
    e?.stopPropagation?.();
    setIsAddressSheetOpen(true);
  };

  const handleAddToCartPress = (e?: any) => {
    // Prevent card press when tapping add to cart
    e?.stopPropagation?.();
    onPress?.();
  };
  // logic section

  return (
    <View
      style={[
        dynamicStyles.container,
        flag ? dynamicStyles.containerHorizontal : dynamicStyles.containerGrid,
      ]}
    >
      {/* Card pressable area */}
      <Pressable
        onPress={handleCardPress}
        style={({ pressed }) => [pressed && dynamicStyles.pressed]}
      >
        <View style={dynamicStyles.imageContainer}>
          <Image
            source={image}
            style={dynamicStyles.image}
            contentFit="cover"
          />

          {hasPlusBadge ? (
            <View style={dynamicStyles.plusBadge}>
              <Text style={dynamicStyles.plusBadgeText}>Trivantage Plus</Text>
            </View>
          ) : hasNewBadge ? (
            <View style={dynamicStyles.newArrivalBadge}>
              <Text style={dynamicStyles.plusBadgeText}>New Arrival</Text>
            </View>
          ) : null}

          <View style={dynamicStyles.overlayButtonsContainer}>
            <TouchableOpacity
              onPress={handleWishlistPress}
              style={dynamicStyles.overlayButton}
              activeOpacity={0.85}
            >
              <AsslistIcon width={20} height={20} />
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

            <View style={{ height: 10 }}>
              {offer ? (
                <Text style={dynamicStyles.offerText}>
                  {offer} <Text style={dynamicStyles.pricecut}>$12,340</Text>
                </Text>
              ) : null}
            </View>
          </View>

          <TouchableOpacity
            onPress={handleAddToCartPress}
            style={dynamicStyles.addToCartButton}
            activeOpacity={0.85}
          >
            <AsslistIcon width={iconSize} height={iconSize} />
          </TouchableOpacity>
        </View>
      </Pressable>

      <View style={dynamicStyles.infoContainer}>
        <View style={dynamicStyles.infoContent}>
          <Text style={dynamicStyles.productId}>{id}</Text>
          <Text
            style={dynamicStyles.productTitle}
            numberOfLines={3}
            ellipsizeMode="tail"
          >
            {title}
          </Text>
          <View style={dynamicStyles.priceContainer}>
            <Text
              style={dynamicStyles.productPrice}
              numberOfLines={2}
              ellipsizeMode="tail"
            >
              {price} <Text style={dynamicStyles.uomText}>/yard</Text>
            </Text>
            <View style={{ height: rs(10, responsive.scaleFactor) }}>
              {offer ? (
                <Text
                  style={dynamicStyles.offerText}
                  numberOfLines={1}
                  ellipsizeMode="tail"
                >
                  {offer} <Text style={dynamicStyles.pricecut}>$12,340</Text>
                </Text>
              ) : null}
            </View>
          </View>
        </View>
        <TouchableOpacity
          onPress={onPress}
          style={dynamicStyles.addToCartButton}
        >
          <Text style={dynamicStyles.addToCartText} numberOfLines={1}>
            {isGuest ? 'Login for Price' : 'ADD TO CART +'}
          </Text>
        </TouchableOpacity>
      </View>
      <BottomSheet
        visible={isAddressSheetOpen}
        onClose={onCloseAddressSheet}
        title=""
        leftActionLabel=""
        onLeftActionPress={onCloseAddressSheet}
        handleColor="#626262"
        maxHeightPct={0.78}
      >
        <MyListView
          productId={id}
          mockLists={mockLists}
          handleAddToMyList={handleAddToMyList}
          onClose={onCloseAddressSheet}
        />
      </BottomSheet>
    </View>
  );
};

const styles = (colors: any, r: ResponsiveTokens, isTablet?: boolean) => {
  const scale = r.scaleFactor;
  const imageHeight = isTablet ? rs(200, scale) : rs(150, scale);
  const cardHeight = isTablet ? rs(420, scale) : rs(350, scale);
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
    containerGrid: {
      width: '100%',
      height: cardHeight,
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
      backgroundColor: colors['trivantage-bg'],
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
      backgroundColor: colors['new-arrival-bg'],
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
      flex: 1,
      paddingVertical: r.padding.md,
      paddingHorizontal: r.padding.md,
      justifyContent: 'space-between',
    },
    infoContent: {
      flex: 1,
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
    offerText: {
      fontSize: isTablet ? r.typography.fontSize.sm : r.typography.fontSize.xs,
      fontWeight: r.typography.fontWeight.bold,
      color: colors['new-arrival-bg'],
      marginRight: r.margin.xs,
      height: rs(20, scale),
    },
    pricecut: {
      fontSize: r.typography.fontSize.sm,
      fontWeight: r.typography.fontWeight.normal,
      color: colors['text-muted'] || '#666',
      textDecorationLine: 'line-through',
    },
  });
};

export default ProductCard;
