import { borderRadius } from '@glen-raven/ui';
import { useTheme } from '@glen-raven/ui/themes';
import { Image } from 'expo-image';
import React from 'react';
import {
  PixelRatio,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import type { ResponsiveTokens } from '@glen-raven/ui';

function rs(value: number, scale: number): number {
  return PixelRatio.roundToNearestPixel(value * scale);
}

interface WideBannerProps {
  title: string;
  subtitle: string;
  buttonText: string;
  image: any;
  onPress: () => void;
}

const WideBanner: React.FC<WideBannerProps> = ({
  title,
  subtitle,
  buttonText,
  image,
  onPress,
}) => {
  const { colors, responsive } = useTheme();
  const dynamicStyles = styles(colors, responsive);
  return (
    <View style={dynamicStyles.container}>
      <Image source={image} style={dynamicStyles.bgImage} contentFit="cover" />
      <View style={dynamicStyles.overlay}>
        <Text style={dynamicStyles.title}>{title}</Text>
        <Text style={dynamicStyles.subtitle}>{subtitle}</Text>
        <TouchableOpacity onPress={onPress} style={dynamicStyles.button}>
          <Text style={dynamicStyles.buttonText}>{buttonText}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = (colors: any, r: ResponsiveTokens) => {
  const scale = r.scaleFactor;
  return StyleSheet.create({
    container: {
      height: rs(140, scale),
      marginHorizontal: r.margin['2xl'],
      borderRadius: rs(16, scale),
      overflow: 'hidden',
      marginTop: r.margin['2xl'],
    },
    bgImage: {
      width: '100%',
      height: '100%',
      position: 'absolute',
    },
    overlay: {
      flex: 1,
      backgroundColor: 'rgba(0, 31, 63, 0.4)',
      padding: r.padding.lg,
    },
    title: {
      color: colors['app-bg'],
      fontSize: r.typography.fontSize.lg,
      fontWeight: r.typography.fontWeight.semibold,
    },
    subtitle: {
      color: colors['app-bg'],
      fontSize: r.typography.fontSize.sm,
      paddingTop: r.padding.md,
      fontWeight: r.typography.fontWeight.normal,
    },
    button: {
      backgroundColor: colors['app-bg'],
      paddingHorizontal: r.padding.lg,
      paddingVertical: r.padding.sm,
      borderRadius: rs(20, scale),
      alignSelf: 'flex-start',
      marginTop: r.padding.lg,
    },
    buttonText: {
      color: colors['text-primary'],
      fontSize: r.typography.fontSize.sm,
      fontWeight: r.typography.fontWeight.normal,
    },
  });
};

export default WideBanner;
