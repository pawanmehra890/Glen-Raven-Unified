import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  borderRadius,
  margin,
  useTheme,
  useResponsive,
  useIconSize,
} from '@glen-raven/ui/themes';
import { PixelRatio } from 'react-native';
type Props = {
  title: string;
  image: any;
  onPress?: () => void;
  height?: number;
};
function rs(value: number, scale: number): number {
  return PixelRatio.roundToNearestPixel(value * scale);
}


const CategoryCard: React.FC<Props> = ({ title, image, onPress, }) => {
  const { colors, responsive } = useTheme();
  const { isTablet } = useResponsive();
  const iconSize = useIconSize('lg');
  const dynamicStyles = styles(colors, responsive, isTablet);
  const imageSource = typeof image === 'string' ? { uri: image } : image;

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.85}
      style={dynamicStyles.container}
    >
      <ImageBackground
        source={imageSource}
        style={dynamicStyles.image}
        imageStyle={dynamicStyles.imageRadius}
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

export default CategoryCard;

const styles = (colors: any, r: any, isTablet?: boolean) => {
  const scale = r?.scaleFactor ?? 1;
  const cardHeight = isTablet ? rs(180, scale) : rs(130, scale);
  const iconCircleSize = isTablet ? rs(44, scale) : rs(35, scale);
  return StyleSheet.create({
    container: {
      flex: 1,
      height: cardHeight,
      marginBottom: r?.margin?.lg ?? margin.lg,
    },
    image: {
      flex: 1,
      justifyContent: 'flex-end',
      width: '100%',
      height: '100%',
    },
    imageRadius: {
      borderRadius: borderRadius.xl,
    },
    overlay: {
      borderRadius: borderRadius.xl,
    },
    title: {
      color: colors['primary-foreground'],
      fontSize: isTablet ? (r?.typography?.fontSize?.lg ?? 18) : 16,
      fontWeight: '600',
      left: 10,
      bottom: 10,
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
