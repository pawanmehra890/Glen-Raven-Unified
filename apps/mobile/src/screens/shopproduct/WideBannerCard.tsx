import { typography, padding, margin } from '@glen-raven/ui';
import { Ionicons } from '@expo/vector-icons';
import { useTheme, useResponsive, useIconSize } from '@glen-raven/ui/themes';
import React from 'react';
import {
  View,
  Text,
  PixelRatio,
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
} from 'react-native';

type Props = {
  title: string;
  image: string;
};

const { fontSize, fontWeight, lineHeight } = typography;

function rs(value: number, scale: number): number {
  return PixelRatio.roundToNearestPixel(value * scale);
}

const WideBannerCard: React.FC<Props> = ({ title, image }) => {
  const { colors, responsive } = useTheme();
  const { isTablet } = useResponsive();
  const iconSize = useIconSize('lg');
  const dynamicStyles = styles(colors, responsive, isTablet);

  return (
    <TouchableOpacity activeOpacity={0.9} style={dynamicStyles.container}>
      <ImageBackground
        source={image}
        style={dynamicStyles.image}
        imageStyle={dynamicStyles.radius}
      >
        <View style={dynamicStyles.overlay} />
        <Text style={dynamicStyles.title}>{title}</Text>

        <View style={dynamicStyles.iconCircle}>
          <Ionicons
            name="arrow-forward"
            size={iconSize}
            color="#fff"
            style={{ transform: [{ rotate: '-45deg' }] }}
          />
        </View>
      </ImageBackground>
    </TouchableOpacity>
  );
};

export default WideBannerCard;

const styles = (colors: any, r: any, isTablet?: boolean) => {
  const scale = r?.scaleFactor ?? 1;
  const bannerHeight = isTablet ? rs(170, scale) : rs(120, scale);
  const iconCircleSize = isTablet ? rs(44, scale) : rs(36, scale);
  return StyleSheet.create({
    container: {
      height: bannerHeight,
      marginRight: r?.margin?.xl ?? margin.xl,
      marginBottom: r?.margin?.lg ?? margin.lg,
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
      backgroundColor: colors.cardOverlay,
      borderRadius: 16,
    },
    title: {
      color: '#fff',
      fontSize: isTablet
        ? (r?.typography?.fontSize?.['2xl'] ?? 24)
        : fontSize.xl,
      fontWeight: fontWeight.bold,
    },
    iconCircle: {
      position: 'absolute',
      right: 12,
      bottom: 12,
      width: iconCircleSize,
      height: iconCircleSize,
      borderRadius: iconCircleSize / 2,
      borderWidth: 1,
      borderColor: '#fff',
      alignItems: 'center',
      justifyContent: 'center',
    },
  });
};
