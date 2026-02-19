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

/** CTA button background: light pink/salmon for deals like "Upto 30% OFF", dark red for "Trivantage Plus" */
export interface FeaturedDealSmallCardProps {
  title: string;
  subtitle?: string;
  /** Shown as the CTA button label (e.g. "Upto 30% OFF", "Trivantage Plus") */
  badgeText: string;
  image: ImageSourcePropType;
  /** CTA button background color (e.g. '#e07a7a' for salmon, '#8b2942' for maroon) */
  ctaBackgroundColor?: string;
  onPress?: () => void;
}

const DEFAULT_CTA_BG = '#8b2942';

const FeaturedDealSmallCard: React.FC<FeaturedDealSmallCardProps> = ({
  title,
  subtitle,
  badgeText,
  image,
  ctaBackgroundColor = DEFAULT_CTA_BG,
  onPress,
}) => {
  const { responsive } = useTheme();
  const { isTablet } = useResponsive();
  const scale = responsive?.scaleFactor ?? 1;
  const cardHeight = isTablet ? rs(160, scale) : rs(125, scale);
  const titleSize = isTablet ? rs(16, scale) : rs(15, scale);
  const subtitleSize = titleSize - 2;
  const ctaHeight = rs(35, scale);
  const padding = rs(12, scale);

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
        <View style={[styles.content, { padding }]}>
          <View style={{flex: 1}}>
            <Text
              style={[styles.title, { fontSize: titleSize }]}
              numberOfLines={1}
            >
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
          </View>
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={onPress}
            style={[
              styles.ctaButton,
              {
                height: ctaHeight,
                paddingHorizontal: rs(14, scale),
                borderRadius: ctaHeight / 2,
                backgroundColor: ctaBackgroundColor,
              },
            ]}
          >
            <Text style={styles.ctaText} numberOfLines={1}>
              {badgeText}
            </Text>
          </TouchableOpacity>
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
    justifyContent: 'space-between',
  },
  radius: {
    borderRadius: 18,
  },
  overlay: {
    flex: 1,
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.32)',
  },
  content: {
    zIndex: 1,
    height: '100%',
    justifyContent: 'space-between',
  },
  title: {
    color: '#fff',
    fontWeight: '700',
  },
  subtitle: {
    color: 'rgba(255,255,255,0.92)',
    marginTop: 5,
  },
  ctaButton: {
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'flex-start',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 3,
  },
  ctaText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '700',
  },
});
