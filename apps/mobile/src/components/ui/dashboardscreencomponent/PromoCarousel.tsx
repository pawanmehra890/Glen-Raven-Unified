import { TruckIcon } from '@/assets/icons';
import { useTheme } from '@glen-raven/ui/themes';
import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import {
  PixelRatio,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import Carousel from 'react-native-reanimated-carousel';
import type { ResponsiveTokens } from '@glen-raven/ui';

function rs(value: number, scale: number): number {
  return PixelRatio.roundToNearestPixel(value * scale);
}

interface PromoCarouselProps {
  carouselList: any[];
}

const PromoCarousel = ({ carouselList }: PromoCarouselProps) => {
  const { width } = useWindowDimensions();
  const { colors, responsive } = useTheme();
  const dynamicStyles = styles(colors, responsive);

  const [activeIndex, setActiveIndex] = useState(0);
  const activeGradient = {
    colors: [
      colors['app-button-primary-dark'],
      colors['app-button-primary-light'],
    ] as [string, string, ...string[]],
    start: { x: 0, y: 0 },
    end: { x: 0.8, y: 0 },
  };

  const renderHighlightedText = (text: string) => {
    const parts = text.split('|');
    return parts.map((part, index) => {
      if (index % 2 === 1) {
        return (
          <View key={index} style={dynamicStyles.highlightContainer}>
            <Text style={dynamicStyles.highlightText}>{part}</Text>
          </View>
        );
      }
      return (
        <Text key={index} style={dynamicStyles.shippingText}>
          {part}
        </Text>
      );
    });
  };

  const bannerHeight = rs(110, responsive.scaleFactor);
  const bannerWidth = width * 0.95;

  return (
    <View style={dynamicStyles.container}>
      <Carousel
        loop
        width={width}
        height={bannerHeight}
        autoPlay={true}
        autoPlayInterval={3000}
        data={carouselList}
        scrollAnimationDuration={1000}
        mode="parallax"
        modeConfig={{
          parallaxScrollingOffset: 70,
          parallaxScrollingScale: 0.9,
          parallaxAdjacentItemScale: 0.8,
        }}
        onSnapToItem={index => setActiveIndex(index)}
        renderItem={({ item }: any) => (
          <View style={dynamicStyles.carouselItem}>
            <LinearGradient
              colors={activeGradient.colors}
              start={activeGradient.start || { x: 0, y: 0 }}
              end={activeGradient.end || { x: 1, y: 0 }}
              style={[
                dynamicStyles.banner,
                { width: bannerWidth, height: bannerHeight },
              ]}
            >
              <View style={dynamicStyles.bannerContent}>
                <View style={dynamicStyles.bannerTextContainer}>
                  <View style={dynamicStyles.labelRow}>
                    {renderHighlightedText(item.label)}
                  </View>
                  <Text style={dynamicStyles.bannerSubtext}>
                    {item.description}
                  </Text>
                </View>
                <View
                  style={{
                    position: 'absolute',
                    right: 2,
                    bottom: -1,
                    opacity: 0.5,
                  }}
                >
                  <TruckIcon />
                </View>
              </View>
            </LinearGradient>
          </View>
        )}
      />

      <View style={dynamicStyles.pagination}>
        {carouselList.map((_, index) => (
          <View
            key={index}
            style={[
              dynamicStyles.dot,
              activeIndex === index && dynamicStyles.activeDot,
            ]}
          />
        ))}
      </View>
    </View>
  );
};

const styles = (_colors: any, r: ResponsiveTokens) => {
  const scale = r.scaleFactor;
  return StyleSheet.create({
    container: {
      marginTop: r.margin.xs,
    },
    carouselItem: {
      alignItems: 'center',
      justifyContent: 'center',
    },
    banner: {
      borderRadius: rs(16, scale),
      justifyContent: 'center',
    },
    bannerContent: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      overflow: 'hidden',
      padding: r.padding.lg,
    },
    bannerTextContainer: {
      flex: 1,
      zIndex: 1,
    },
    labelRow: {
      flexDirection: 'row',
      alignItems: 'center',
      flexWrap: 'wrap',
      marginBottom: r.margin.md,
    },
    shippingText: {
      color: '#FFFFFF',
      fontSize: r.typography.fontSize.lg,
      fontWeight: r.typography.fontWeight.bold,
    },
    highlightContainer: {
      backgroundColor: '#FFFFFF',
      paddingHorizontal: rs(8, scale),
      paddingVertical: rs(2, scale),
      borderRadius: rs(6, scale),
      marginHorizontal: rs(6, scale),
    },
    highlightText: {
      color: '#000000',
      fontSize: r.typography.fontSize.lg,
      fontWeight: r.typography.fontWeight.bold,
    },
    bannerSubtext: {
      color: 'rgba(255, 255, 255, 0.7)',
      fontSize: r.typography.fontSize.sm,
      lineHeight: rs(20, scale),
      maxWidth: '70%',
    },
    pagination: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      gap: rs(4, scale),
      marginTop: r.margin.sm,
    },
    dot: {
      width: rs(25, scale),
      height: rs(4, scale),
      backgroundColor: '#717171',
      borderRadius: rs(2, scale),
    },
    activeDot: {
      backgroundColor: '#3b82f6',
      width: rs(25, scale),
    },
  });
};

export default PromoCarousel;
