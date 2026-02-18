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
import { useTheme, useResponsive, useIconSize } from '@glen-raven/ui/themes';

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
  const iconSize = useIconSize('md');
  const scale = responsive?.scaleFactor ?? 1;
  const bannerHeight = isTablet ? rs(160, scale) : rs(140, scale);
  const titleSize = isTablet ? rs(18, scale) : rs(16, scale);
  const ctaHeight = rs(40, scale);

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
        <View style={styles.content}>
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
                  fontSize: titleSize * 0.875,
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
            style={[styles.ctaButton, { height: ctaHeight, minWidth: rs(120, scale) }]}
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
    marginBottom: 16,
    overflow: 'hidden',
  },
  image: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: 14,
  },
  radius: {
    borderRadius: 16,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.25)',
  },
  content: {
    zIndex: 1,
  },
  title: {
    fontWeight: '600',
    marginBottom: 6,
    maxWidth: '75%',
  },
  subtitle: {
    marginBottom: 10,
    maxWidth: '75%',
  },
  ctaButton: {
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 16,
  },
  ctaText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1a1a1a',
  },
});
