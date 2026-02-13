import { AsslistIcon } from '@/assets/icons';
import { useTheme } from '@glen-raven/ui/themes';
import { Image } from 'expo-image';
import { borderRadius, typography, padding, margin } from '@glen-raven/ui';
import { useAuthStore } from '@glen-raven/shared';
import React, { useState } from 'react';
import {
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

const { fontSize, fontWeight } = typography;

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
  const router = useRouter();
  const { colors } = useTheme();
  const { isGuest } = useAuthStore();
  const dynamicStyles = styles(colors);

  // logic section
  const [isAddressSheetOpen, setIsAddressSheetOpen] = useState(false);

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
        flag
          ? { width: Platform.OS === 'ios' ? '9%' : '12%' }
          : { width: '100%' },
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
            <Text style={dynamicStyles.addToCartText}>
              {isGuest ? 'Login for Price' : 'ADD TO CART +'}
            </Text>
          </TouchableOpacity>
        </View>
      </Pressable>

      {/* BottomSheet should NOT be inside the Pressable */}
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

const styles = (colors: any) =>
  StyleSheet.create({
    container: {
      backgroundColor: colors['app-bg'],
      borderRadius: borderRadius.xxl,
      marginRight: margin.md,
      overflow: 'hidden',
      borderWidth: 1,
      borderColor: '#F0F2F5',
      padding: padding.sm,
      marginBottom: margin.md,
      // minHeight: 320
    },
    pressed: {
      opacity: 0.92,
    },
    imageContainer: {
      height: 150,
      width: '100%',
      position: 'relative',
      backgroundColor: '#F0F2F5',
      borderRadius: borderRadius.xxl,
      overflow: 'hidden',
    },
    image: {
      height: '100%',
      width: '100%',
    },
    plusBadge: {
      position: 'absolute',
      top: 20,
      left: 0,
      backgroundColor: colors['trivantage-bg'],
      paddingHorizontal: padding.md,
      paddingVertical: padding.xs,
      borderTopRightRadius: borderRadius.md,
      borderBottomRightRadius: borderRadius.md,
    },
    plusBadgeText: {
      color: colors['app-bg'],
      fontSize: fontSize.xs,
      fontWeight: fontWeight.bold,
    },
    newArrivalBadge: {
      position: 'absolute',
      top: 20,
      left: 0,
      backgroundColor: colors['new-arrival-bg'],
      paddingHorizontal: padding.md,
      paddingVertical: padding.xs,
      borderTopRightRadius: borderRadius.md,
      borderBottomRightRadius: borderRadius.md,
    },
    overlayButtonsContainer: {
      position: 'absolute',
      bottom: 0,
      right: 0,
      flexDirection: 'row',
      backgroundColor: colors['app-bg'],
      borderTopLeftRadius: borderRadius.xl,
      padding: padding.xs,
      paddingHorizontal: padding.sm,
      paddingVertical: padding.sm,
      shadowColor: colors['app-bg'],
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    overlayButton: {
      width: 30,
      height: 30,
      borderRadius: borderRadius.md,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: '#E5E7EB',
      marginLeft: margin.xs,
      marginRight: margin.xs,
    },
    infoContainer: {
      width: '100%',
      paddingVertical: padding.md,
      paddingHorizontal: padding.md,
    },
    productId: {
      fontSize: fontSize.sm,
      fontWeight: fontWeight.semibold,
      color: colors['app-button-primary-dark'],
    },
    productTitle: {
      width: '100%',
      fontSize: fontSize.sm,
      color: colors['app-button-primary-dark'],
      fontWeight: fontWeight.semibold,
      marginBottom: margin.sm,
    },
    priceContainer: {
      marginBottom: margin.md,
    },
    productPrice: {
      fontSize: fontSize.sm,
      fontWeight: fontWeight.bold,
      color: '#000',
    },
    uomText: {
      fontSize: fontSize.xs,
      fontWeight: fontWeight.normal,
      color: colors['text-muted'] || '#666',
    },
    addToCartButton: {
      backgroundColor: colors['app-button-primary-dark'],
      height: 35,
      borderRadius: borderRadius.lg,
      justifyContent: 'center',
      alignItems: 'center',
      width: '100%',
    },
    addToCartText: {
      color: colors['app-bg'],
      fontSize: fontSize.sm,
      fontWeight: fontWeight.semibold,
    },
    offerText: {
      fontSize: fontSize.xs,
      fontWeight: fontWeight.bold,
      color: colors['new-arrival-bg'],
      marginRight: margin.xs,
      height: 20,
    },
    pricecut: {
      fontSize: fontSize.sm,
      fontWeight: fontWeight.normal,
      color: colors['text-muted'] || '#666',
      textDecorationLine: 'line-through',
    },
  });

export default ProductCard;
