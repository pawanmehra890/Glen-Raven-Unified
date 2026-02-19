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

export interface FeaturedDealWideBannerProps {
  title: string;
  subtitle?: string;
  image: ImageSourcePropType;
  ctaText: string;
  onPress?: () => void;
}

const FeaturedDealWideBanner: React.FC<FeaturedDealWideBannerProps> = ({
  title,
  subtitle,
  image,
  ctaText,
  onPress,
}) => {
  const { colors, responsive } = useTheme();
  const { isTablet } = useResponsive();
  const scale = responsive?.scaleFactor ?? 1;
  const bannerHeight = isTablet ? rs(180, scale) : rs(140, scale);
  const titleSize = isTablet ? rs(20, scale) : rs(18, scale);
  const subtitleSize = titleSize * 0.7;
  const ctaHeight = rs(42, scale);
  const ctaPaddingH = rs(24, scale);

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={onPress}
      style={[styles.container, { height: bannerHeight }]}
    >
      <ImageBackground
        source={image}
        style={styles.image}
        imageStyle={styles.radius}
      >
        <View style={[styles.overlay, { borderRadius: styles.radius.borderRadius }]} />
        <View style={[styles.content, { padding: rs(16, scale) }]}>
          <Text
            style={[
              styles.title,
              { fontSize: titleSize, color: colors['primary-foreground'] ?? '#fff' },
            ]}
            numberOfLines={2}
          >
            {title}
          </Text>
          {subtitle ? (
            <Text
              style={[
                styles.subtitle,
                {
                  fontSize: subtitleSize,
                  color: colors['primary-foreground'] ?? 'rgba(255,255,255,0.95)',
                },
              ]}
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
                minWidth: rs(140, scale),
                paddingHorizontal: ctaPaddingH,
                borderRadius: ctaHeight / 2,
              },
            ]}
          >
            <Text style={styles.ctaText}>{ctaText}</Text>
          </TouchableOpacity>
        </View>
      </ImageBackground>
    </TouchableOpacity>
  );
};

export default FeaturedDealWideBanner;

const styles = StyleSheet.create({
  container: {
    marginBottom: 12,
    overflow: 'hidden',
  },
  image: {
    flex: 1,
    // justifyContent: 'flex-end',
  },
  radius: {
    borderRadius: 18,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.28)',
  },
  content: {
    zIndex: 1,
  },
  title: {
    fontWeight: '700',
    marginBottom: 8,
    maxWidth: '100%',
  },
  subtitle: {
    marginBottom: 12,
    maxWidth: '100%',
  },
  ctaButton: {
    backgroundColor: 'rgba(255,255,255,0.98)',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'flex-start',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 4,
    elevation: 3,
    marginTop: 5,
  },
  ctaText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1a1a1a',
  },
});
