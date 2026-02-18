import React from 'react';
import {
  View,
  Text,
  PixelRatio,
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
  ImageSourcePropType,
} from 'react-native';
import { useTheme, useResponsive } from '@glen-raven/ui/themes';

function rs(value: number, scale: number): number {
  return PixelRatio.roundToNearestPixel(value * scale);
}

export interface FeaturedDealSmallCardProps {
  title: string;
  subtitle?: string;
  badgeText: string;
  image: ImageSourcePropType;
  onPress?: () => void;
}

const FeaturedDealSmallCard: React.FC<FeaturedDealSmallCardProps> = ({
  title,
  subtitle,
  badgeText,
  image,
  onPress,
}) => {
  const { colors, responsive } = useTheme();
  const { isTablet } = useResponsive();
  const scale = responsive?.scaleFactor ?? 1;
  const cardHeight = isTablet ? rs(140, scale) : rs(120, scale);
  const titleSize = isTablet ? rs(15, scale) : rs(14, scale);
  const badgeTop = rs(8, scale);
  const badgePaddingH = rs(8, scale);
  const badgePaddingV = rs(4, scale);

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={onPress}
      style={[styles.container, { height: cardHeight }]}
    >
      <ImageBackground
        source={image}
        style={styles.image}
        imageStyle={styles.radius}
      >
        <View style={[styles.overlay, { borderRadius: styles.radius.borderRadius }]} />
        <View style={[styles.badge, { top: badgeTop, paddingHorizontal: badgePaddingH, paddingVertical: badgePaddingV }]}>
          <Text style={styles.badgeText} numberOfLines={1}>{badgeText}</Text>
        </View>
        <View style={styles.content}>
          <Text
            style={[styles.title, { fontSize: titleSize }]}
            numberOfLines={1}
          >
            {title}
          </Text>
          {subtitle ? (
            <Text
              style={[styles.subtitle, { fontSize: titleSize - 2 }]}
              numberOfLines={1}
            >
              {subtitle}
            </Text>
          ) : null}
        </View>
      </ImageBackground>
    </TouchableOpacity>
  );
};

export default FeaturedDealSmallCard;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    minWidth: 0,
    marginHorizontal: 6,
    overflow: 'hidden',
  },
  image: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: 10,
  },
  radius: {
    borderRadius: 16,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  badge: {
    position: 'absolute',
    left: 10,
    backgroundColor: 'rgba(0,0,0,0.6)',
    borderRadius: 6,
    zIndex: 1,
  },
  badgeText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '600',
  },
  content: {
    zIndex: 1,
  },
  title: {
    color: '#fff',
    fontWeight: '600',
  },
  subtitle: {
    color: 'rgba(255,255,255,0.9)',
    marginTop: 2,
  },
});
