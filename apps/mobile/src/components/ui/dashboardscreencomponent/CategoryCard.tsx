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
import { borderRadius } from '@glen-raven/ui';
import type { ResponsiveTokens } from '@glen-raven/ui';

function rs(value: number, scale: number): number {
  return PixelRatio.roundToNearestPixel(value * scale);
}

interface CategoryCardProps {
  title: string;
  subtitle: string;
  badgeText?: string;
  image: any;
  isSmall?: boolean;
  subscriptionFlag?: boolean;
  onPress?: () => void;
}

const CategoryCard: React.FC<CategoryCardProps> = ({
  title,
  subtitle,
  badgeText,
  image,
  isSmall,
  subscriptionFlag,
  onPress,
}) => {
  const { colors, responsive } = useTheme();
  const dynamicStyles = styles(colors, responsive);
  return (
    <View
      style={[dynamicStyles.container, isSmall && dynamicStyles.smallContainer]}
    >
      <Image source={image} style={dynamicStyles.bgImage} contentFit="cover" />
      <View style={dynamicStyles.overlay}>
        <Text style={dynamicStyles.title}>{title}</Text>
        <Text style={dynamicStyles.subtitle}>{subtitle}</Text>

        {subscriptionFlag ? (
          <TouchableOpacity
            onPress={onPress}
            style={dynamicStyles.subscriptionBadge}
          >
            <Text style={dynamicStyles.subscriptionBadgeText}>{badgeText}</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity onPress={onPress} style={dynamicStyles.badge}>
            <Text style={dynamicStyles.badgeText}>{badgeText}</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = (colors: any, r: ResponsiveTokens) => {
  const scale = r.scaleFactor;
  return StyleSheet.create({
    container: {
      height: rs(130, scale),
      borderRadius: rs(16, scale),
      overflow: 'hidden',
      flex: 1,
    },
    smallContainer: {
      marginHorizontal: 0,
    },
    bgImage: {
      width: '100%',
      height: '100%',
      position: 'absolute',
    },
    overlay: {
      flex: 1,
      backgroundColor: 'rgba(0, 0, 0, 0.3)',
      padding: r.padding.md,
      justifyContent: 'flex-start',
    },
    title: {
      color: colors['app-bg'],
      fontSize: r.typography.fontSize.base,
      fontWeight: r.typography.fontWeight.bold,
    },
    subtitle: {
      color: colors['app-bg'],
      fontSize: r.typography.fontSize.xs,
      marginTop: r.margin.sm,
      marginBottom: r.margin.lg,
    },
    badge: {
      backgroundColor: colors['app-bg'],
      paddingHorizontal: r.padding.md,
      paddingVertical: r.padding.sm,
      marginVertical: r.margin.xs,
      borderRadius: rs(20, scale),
      alignSelf: 'flex-start',
    },
    subscriptionBadge: {
      backgroundColor: colors['trivantage-bg'],
      paddingHorizontal: r.padding.md,
      paddingVertical: r.padding.sm,
      marginVertical: r.margin.xs,
      borderRadius: rs(20, scale),
      alignSelf: 'flex-start',
    },
    badgeText: {
      color: '#D1204E',
      fontSize: r.typography.fontSize.sm,
      fontWeight: r.typography.fontWeight.medium,
    },
    subscriptionBadgeText: {
      color: colors['primary-foreground'],
      fontSize: r.typography.fontSize.sm,
      fontWeight: r.typography.fontWeight.medium,
    },
  });
};

export default CategoryCard;
