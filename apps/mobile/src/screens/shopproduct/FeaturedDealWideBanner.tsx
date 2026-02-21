import React from 'react';
import {
  Text,
  PixelRatio,
  StyleSheet,
  TouchableOpacity,
  ImageSourcePropType,
} from 'react-native';
import { useTheme, useResponsive } from '@glen-raven/ui/themes';

function rs(value: number, scale: number): number {
  return PixelRatio.roundToNearestPixel(value * scale);
}

/** Solid gray card background to match design (medium-dark gray) */
const CARD_BG = '#8C969F';

export interface FeaturedDealWideBannerProps {
  title: string;
  subtitle?: string;
  image?: ImageSourcePropType;
  ctaText: string;
  onPress?: () => void;
}

const FeaturedDealWideBanner: React.FC<FeaturedDealWideBannerProps> = ({
  title,
  subtitle,
  ctaText,
  onPress,
  image: _image,
}) => {
  const { responsive } = useTheme();
  const { isTablet } = useResponsive();
  const scale = responsive?.scaleFactor ?? 1;
  const bannerHeight = isTablet ? rs(168, scale) : rs(145, scale);
  const titleSize = isTablet ? rs(20, scale) : rs(18, scale);
  const subtitleSize = isTablet ? rs(15, scale) : rs(14, scale);
  const ctaHeight = rs(40, scale);
  const padding = rs(20, scale);

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={onPress}
      style={[styles.container, styles.card, { height: bannerHeight, padding }]}
    >
      <Text style={[styles.title, { fontSize: titleSize }]} numberOfLines={2}>
        {title}
      </Text>
      {subtitle ? (
        <Text
          style={[styles.subtitle, { fontSize: subtitleSize }]}
          numberOfLines={2}
        >
          {subtitle}
        </Text>
      ) : null}
      <TouchableOpacity
        activeOpacity={0.85}
        onPress={onPress}
        style={[
          styles.ctaButton,
          {
            height: ctaHeight,
            paddingHorizontal: rs(24, scale),
            borderRadius: rs(20, scale),
          },
        ]}
      >
        <Text style={styles.ctaText}>{ctaText}</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
};

export default FeaturedDealWideBanner;

const styles = StyleSheet.create({
  container: {
    marginBottom: 12,
    overflow: 'hidden',
  },
  card: {
    backgroundColor: CARD_BG,
    justifyContent: 'flex-start',
    borderRadius: 18,
  },
  title: {
    fontWeight: '700',
    color: '#E8EAED',
    marginBottom: 8,
  },
  subtitle: {
    color: 'rgba(232,234,237,0.95)',
    marginBottom: 16,
  },
  ctaButton: {
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'flex-start',
  },
  ctaText: {
    fontSize: 15,
    fontWeight: '500',
    color: '#1a1a1a',
  },
});
