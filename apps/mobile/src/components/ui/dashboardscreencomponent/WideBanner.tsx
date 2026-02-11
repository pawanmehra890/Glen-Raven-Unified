import { borderRadius, typography, padding, margin } from '@glen-raven/ui';
import { useTheme } from '@glen-raven/ui/themes';
import { Image } from 'expo-image';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface WideBannerProps {
  title: string;
  subtitle: string;
  buttonText: string;
  image: any;
  onPress: () => void;
}
const { fontSize, fontWeight } = typography;

const WideBanner: React.FC<WideBannerProps> = ({
  title,
  subtitle,
  buttonText,
  image,
  onPress,
}) => {
  const { colors } = useTheme();
  const dynamicStyles = styles(colors);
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

const styles = (colors: any) =>
  StyleSheet.create({
    container: {
      height: 120,
      marginHorizontal: margin['2xl'],
      borderRadius: borderRadius.xl,
      overflow: 'hidden',
      marginTop: margin['2xl'],
    },
    bgImage: {
      width: '100%',
      height: '100%',
      position: 'absolute',
    },
    overlay: {
      flex: 1,
      backgroundColor: 'rgba(0, 31, 63, 0.4)',
      padding: padding.lg,
    },
    title: {
      color: colors['app-bg'],
      fontSize: fontSize.lg,
      fontWeight: fontWeight.semibold,
    },
    subtitle: {
      color: colors['app-bg'],
      fontSize: fontSize.sm,
      paddingTop: padding.md,
      fontWeight: fontWeight.normal,
    },
    button: {
      backgroundColor: colors['app-bg'],
      paddingHorizontal: padding.lg,
      paddingVertical: padding.sm,
      borderRadius: borderRadius.xxl,
      alignSelf: 'flex-start',
      marginTop: padding.lg,
    },
    buttonText: {
      color: colors['text-primary'],
      fontSize: fontSize.sm,
      fontWeight: fontWeight.normal,
    },
  });

export default WideBanner;
