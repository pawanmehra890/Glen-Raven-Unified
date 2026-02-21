import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  PixelRatio,
  TouchableOpacity,
  ImageSourcePropType,
} from 'react-native';
import { Image } from 'expo-image';
import { useTheme, useResponsive } from '@glen-raven/ui/themes';
import { Ionicons } from '@expo/vector-icons';
import type { CartItemType } from './mockCartData';
import { getLineTotal } from './mockCartData';

function rs(value: number, scale: number): number {
  return PixelRatio.roundToNearestPixel(value * scale);
}

export interface CartItemRowProps {
  item: CartItemType;
  onQuantityChange: (itemId: string, newQty: number) => void;
  onRemove?: (itemId: string) => void;
}

const CartItemRow: React.FC<CartItemRowProps> = ({
  item,
  onQuantityChange,
  onRemove,
}) => {
  const { colors, responsive } = useTheme();
  const { isTablet } = useResponsive();
  const scale = responsive?.scaleFactor ?? 1;
  const dynamicStyles = makeStyles(colors, scale, isTablet);

  const imageSource: ImageSourcePropType =
    typeof item.image === 'number' ? item.image : item.image;

  const lineTotalStr = getLineTotal(item);
  const canDecrease = item.quantity > 1;

  return (
    <View style={dynamicStyles.row}>
      <View style={dynamicStyles.imageWrap}>
        <Image
          source={imageSource}
          style={dynamicStyles.image}
          contentFit="cover"
        />
      </View>

      <View style={dynamicStyles.content}>
        <Text style={dynamicStyles.title} numberOfLines={2}>
          {item.title}
        </Text>
        {item.subtitle ? (
          <Text style={dynamicStyles.subtitle} numberOfLines={1}>
            {item.subtitle}
          </Text>
        ) : null}

        <View style={dynamicStyles.priceRow}>
          <Text style={dynamicStyles.pricePerUnit}>
            ${item.pricePerUnit}
            {item.uom ? ` / ${item.uom}` : ''}
          </Text>
        </View>

        <View style={dynamicStyles.quantityRow}>
          <View style={dynamicStyles.quantitySelector}>
            <TouchableOpacity
              onPress={() =>
                canDecrease && onQuantityChange(item.id, item.quantity - 1)
              }
              style={[
                dynamicStyles.qtyBtn,
                !canDecrease && dynamicStyles.qtyBtnDisabled,
              ]}
              disabled={!canDecrease}
              activeOpacity={0.7}
            >
              <Ionicons
                name="remove"
                size={rs(18, scale)}
                color={
                  canDecrease
                    ? (colors['app-button-primary-dark'] ?? '#1e3a5f')
                    : '#9CA3AF'
                }
              />
            </TouchableOpacity>
            <Text style={dynamicStyles.qtyValue}>{item.quantity}</Text>
            <TouchableOpacity
              onPress={() => onQuantityChange(item.id, item.quantity + 1)}
              style={dynamicStyles.qtyBtn}
              activeOpacity={0.7}
            >
              <Ionicons
                name="add"
                size={rs(18, scale)}
                color={colors['app-button-primary-dark'] ?? '#1e3a5f'}
              />
            </TouchableOpacity>
          </View>
          <Text style={dynamicStyles.lineTotal}>{lineTotalStr}</Text>
        </View>
      </View>

      {onRemove ? (
        <TouchableOpacity
          onPress={() => onRemove(item.id)}
          style={dynamicStyles.removeBtn}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Ionicons name="trash-outline" size={rs(20, scale)} color="#94A3B8" />
        </TouchableOpacity>
      ) : null}
    </View>
  );
};

export default CartItemRow;

function makeStyles(
  colors: Record<string, string>,
  scale: number,
  isTablet?: boolean
) {
  const imageSize = isTablet ? rs(88, scale) : rs(72, scale);
  const gap = rs(12, scale);
  const fontSizeBase = isTablet ? rs(15, scale) : rs(14, scale);
  const fontSizeSm = isTablet ? rs(13, scale) : rs(12, scale);
  const qtyBtnSize = rs(36, scale);

  return StyleSheet.create({
    row: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap,
      paddingVertical: rs(14, scale),
      paddingHorizontal: rs(16, scale),
      backgroundColor: colors['app-bg-paper'] ?? '#FFFFFF',
      borderRadius: rs(12, scale),
      borderWidth: 1,
      borderColor: colors['app-orders-card-divider'] ?? '#E2E8F0',
      marginBottom: rs(12, scale),
    },
    imageWrap: {
      width: imageSize,
      height: imageSize,
      borderRadius: rs(10, scale),
      overflow: 'hidden',
      backgroundColor: '#F1F5F9',
    },
    image: {
      width: '100%',
      height: '100%',
    },
    content: {
      flex: 1,
      minWidth: 0,
    },
    title: {
      fontSize: fontSizeBase,
      fontWeight: '600',
      color: colors['app-text-primary'] ?? '#0F172A',
      lineHeight: fontSizeBase * 1.25,
    },
    subtitle: {
      fontSize: fontSizeSm,
      color: colors['app-orders-card-label'] ?? '#64748B',
      marginTop: rs(2, scale),
    },
    priceRow: {
      marginTop: rs(6, scale),
    },
    pricePerUnit: {
      fontSize: fontSizeSm,
      fontWeight: '500',
      color: colors['app-orders-card-label'] ?? '#64748B',
    },
    quantityRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: rs(10, scale),
      gap: rs(8, scale),
    },
    quantitySelector: {
      flexDirection: 'row',
      alignItems: 'center',
      borderWidth: 1,
      borderColor: colors['app-orders-card-divider'] ?? '#E2E8F0',
      borderRadius: rs(8, scale),
      overflow: 'hidden',
    },
    qtyBtn: {
      width: qtyBtnSize,
      height: qtyBtnSize,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors['app-bg'] ?? '#F8FAFC',
    },
    qtyBtnDisabled: {
      opacity: 0.5,
    },
    qtyValue: {
      minWidth: rs(32, scale),
      fontSize: fontSizeBase,
      fontWeight: '700',
      color: colors['app-text-primary'] ?? '#0F172A',
      textAlign: 'center',
    },
    lineTotal: {
      fontSize: fontSizeBase,
      fontWeight: '700',
      color: colors['app-text-primary'] ?? '#0F172A',
    },
    removeBtn: {
      padding: rs(4, scale),
      marginTop: -rs(4, scale),
      marginRight: -rs(4, scale),
    },
  });
}
