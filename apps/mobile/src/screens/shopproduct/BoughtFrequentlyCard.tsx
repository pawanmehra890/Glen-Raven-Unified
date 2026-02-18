import React from 'react';
import {
  View,
  Text,
  PixelRatio,
  StyleSheet,
  TouchableOpacity,
  ImageSourcePropType,
} from 'react-native';
import { Image } from 'expo-image';
import { useTheme, useResponsive, useIconSize } from '@glen-raven/ui/themes';
import { Ionicons } from '@expo/vector-icons';

function rs(value: number, scale: number): number {
  return PixelRatio.roundToNearestPixel(value * scale);
}

export interface BoughtFrequentlyCardProps {
  id: string;
  title: string;
  image: ImageSourcePropType;
  onPress?: () => void;
  onAddToCart?: () => void;
}

const BoughtFrequentlyCard: React.FC<BoughtFrequentlyCardProps> = ({
  title,
  image,
  onPress,
  onAddToCart,
}) => {
  const { colors, responsive } = useTheme();
  const { isTablet } = useResponsive();
  const iconSize = useIconSize('md');
  const scale = responsive?.scaleFactor ?? 1;
  const cardWidth = isTablet ? rs(140, scale) : rs(110, scale);
  const imageSize = isTablet ? rs(100, scale) : rs(80, scale);
  const titleSize = isTablet ? rs(13, scale) : rs(12, scale);

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={onPress}
      style={[styles.container, { width: cardWidth }]}
    >
      <View style={[styles.imageWrap, { width: imageSize, height: imageSize }]}>
        <Image
          source={image}
          style={StyleSheet.absoluteFill}
          contentFit="cover"
        />
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={e => {
            e?.stopPropagation?.();
            onAddToCart?.();
          }}
          style={[styles.cartIcon, { width: rs(28, scale), height: rs(28, scale), borderRadius: rs(14, scale) }]}
        >
          <Ionicons name="cart-outline" size={iconSize} color={colors['app-button-primary-dark'] ?? '#1e3a5f'} />
        </TouchableOpacity>
      </View>
      <Text
        style={[styles.title, { fontSize: titleSize }]}
        numberOfLines={2}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
};

export default BoughtFrequentlyCard;

const styles = StyleSheet.create({
  container: {
    marginRight: 12,
    alignItems: 'center',
  },
  imageWrap: {
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 6,
  },
  cartIcon: {
    position: 'absolute',
    right: 4,
    bottom: 4,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 2,
  },
  title: {
    fontWeight: '500',
    color: '#1a1a1a',
    textAlign: 'center',
  },
});
