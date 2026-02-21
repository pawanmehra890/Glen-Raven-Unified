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

/** Solid gray card background to match design */
const CARD_BG = '#8C969F';
/** Reddish-pink for CTA (button bg or text) */
const CTA_PINK = '#C1405D';

/** 'white' = white button + pink text (e.g. Upto 30% OFF); 'filled' = pink button + white text (e.g. Trivantage Plus) */
export type FeaturedDealCtaVariant = 'white' | 'filled';

export interface FeaturedDealSmallCardProps {
  title: string;
  subtitle?: string;
  badgeText: string;
  image?: ImageSourcePropType;
  /** Left card: white bg + pink text. Right card: pink bg + white text. */
  ctaVariant?: FeaturedDealCtaVariant;
  /** Deprecated: use ctaVariant. When ctaVariant not set, filled uses this as button bg. */
  ctaBackgroundColor?: string;
  onPress?: () => void;
}

const FeaturedDealSmallCard: React.FC<FeaturedDealSmallCardProps> = ({
  title,
  subtitle,
  badgeText,
  ctaVariant = 'filled',
  ctaBackgroundColor = CTA_PINK,
  onPress,
}) => {
  const { responsive } = useTheme();
  const { isTablet } = useResponsive();
  const scale = responsive?.scaleFactor ?? 1;
  const cardHeight = isTablet ? rs(150, scale) : rs(140, scale);
  const titleSize = isTablet ? rs(17, scale) : rs(16, scale);
  const subtitleSize = titleSize - 2;
  const ctaHeight = rs(36, scale);
  const padding = rs(16, scale);

  const isWhiteVariant = ctaVariant === 'white';
  const buttonBg = isWhiteVariant ? '#FFFFFF' : ctaBackgroundColor;
  const buttonTextColor = isWhiteVariant ? CTA_PINK : '#FFFFFF';

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={onPress}
      style={[styles.container, styles.card, { height: cardHeight, padding }]}
    >
      <Text style={[styles.title, { fontSize: titleSize }]} numberOfLines={1}>
        {title}
      </Text>
      {subtitle ? (
        <Text
          style={[styles.subtitle, { fontSize: subtitleSize }]}
          numberOfLines={1}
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
            paddingHorizontal: rs(16, scale),
            borderRadius: rs(18, scale),
            backgroundColor: buttonBg,
          },
        ]}
      >
        <Text
          style={[styles.ctaText, { color: buttonTextColor }]}
          numberOfLines={1}
        >
          {badgeText}
        </Text>
      </TouchableOpacity>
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
  card: {
    backgroundColor: CARD_BG,
    justifyContent: 'space-between',
    borderRadius: 18,
  },
  title: {
    color: '#E8EAED',
    fontWeight: '700',
  },
  subtitle: {
    color: 'rgba(232,234,237,0.95)',
    marginTop: 4,
  },
  ctaButton: {
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'flex-start',
  },
  ctaText: {
    fontSize: 13,
    fontWeight: '500',
  },
});
