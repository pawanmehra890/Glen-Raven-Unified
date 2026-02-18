import React from 'react';
import { useRouter } from 'expo-router';
import {
  ImageBackground,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

import { Header } from '@/src/components/ui/Header';
import { Button } from '@/src/components/ui/Button';
import { EmptyBoxIcon } from '@/assets/icons';

import { Logger } from '@glen-raven/shared';
import {
  borderRadius,
  margin,
  padding as paddingTokens,
  typography,
} from '@glen-raven/ui';
import { useTheme } from '@glen-raven/ui/themes';

// ✅ Ensure this file exists: apps/mobile/assets/images/orderBg.jpg
import orderBg from '@/assets/images/orderBg.jpg';

export default function EmptyOrderView() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const dynamicStyles = styles(colors);

  const onStartShopping = () => {
    router.push('/shop');
  };

  const onContactSales = () => {
    Logger.info('EmptyOrderView', 'Contact Sales Representative');
  };

  const onBannerPress = () => {
    // optional: navigate to shop / new arrivals category later
    router.replace('/shop');
  };

  return (
    <SafeAreaView
      style={dynamicStyles.safeArea}
      edges={['top', 'left', 'right']}
    >
      <Header title="Orders" onBack={() => router.back()} />

      <View
        style={[
          dynamicStyles.container,
          { paddingBottom: insets.bottom + paddingTokens.xl },
        ]}
      >
        <View style={dynamicStyles.illustrationWrap}>
          <EmptyBoxIcon width={60} height={60} />
        </View>

        <Text style={dynamicStyles.title}>No orders yet</Text>

        <Text style={dynamicStyles.subtitle}>
          Your order history will appear here once you{'\n'}
          make your first business purchase.
        </Text>

        <View style={dynamicStyles.buttonWrap}>
          <Button title="Start Shopping" onPress={onStartShopping} />
        </View>

        <Pressable
          onPress={onContactSales}
          style={({ pressed }) => [
            dynamicStyles.textButton,
            pressed && dynamicStyles.pressed,
          ]}
        >
          <Text style={dynamicStyles.textButtonLabel}>
            Contact Sales Representative
          </Text>
        </Pressable>

        {/* ✅ Banner Card */}
        <Pressable
          onPress={onBannerPress}
          style={({ pressed }) => [
            dynamicStyles.bannerCard,
            pressed && dynamicStyles.pressed,
          ]}
        >
          <ImageBackground
            source={orderBg}
            style={dynamicStyles.bannerBg}
            imageStyle={dynamicStyles.bannerBgImage}
            resizeMode="cover"
          >
            <View style={dynamicStyles.bannerContent}>
              <Text style={dynamicStyles.bannerTitle}>New Arrival</Text>
              <Text style={dynamicStyles.bannerSubtitle}>
                Industrial Hardware Bulk Deals
              </Text>
            </View>
          </ImageBackground>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = (colors: any) =>
  StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: colors['app-bg'],
    },

    // padding ~20
    container: {
      flex: 1,
      alignItems: 'center',
      //   justifyContent: 'center',
      paddingTop: paddingTokens.full,
      padding: paddingTokens.xl,
    },

    illustrationWrap: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      padding: 0,
      width: 128,
      height: 128,
      backgroundColor: 'rgba(19, 109, 236, 0.1)',
      borderRadius: borderRadius.full,
      marginBottom: margin.full,
    },

    title: {
      fontSize: typography.fontSize['3xl'], // 24
      fontWeight: typography.fontWeight.bold, // 700
      lineHeight: 32,
      letterSpacing: -0.6,
      textAlign: 'center',
      color: colors['app-orders-empty-title'],
      marginBottom: margin.lg,
    },

    subtitle: {
      fontSize: typography.fontSize.lg, // 14
      fontWeight: typography.fontWeight.normal, // 400
      lineHeight: 22.75,
      letterSpacing: 0,
      textAlign: 'center',
      color: colors['app-orders-empty-subtitle'],
      marginBottom: 50,
    },

    buttonWrap: {
      width: '100%',
      marginBottom: margin.full,
    },

    textButton: {
      paddingVertical: paddingTokens.sm,
      paddingHorizontal: paddingTokens.md,
      marginBottom: margin.lg,
    },
    textButtonLabel: {
      fontSize: typography.fontSize.lg,
      fontWeight: typography.fontWeight.semibold, // 600
      lineHeight: 22.5,
      letterSpacing: 0,
      textAlign: 'center',
      color: colors['app-button-primary-dark'], // already token (#00012B)
    },

    // Banner card
    bannerCard: {
      width: '100%',
      height: 100,
      borderRadius: borderRadius.lg,
      overflow: 'hidden',
      marginTop: 49,
    },
    bannerBg: {
      flex: 1,
      justifyContent: 'center',
    },
    bannerBgImage: {
      borderRadius: borderRadius.lg,
    },
    bannerContent: {
      paddingHorizontal: paddingTokens.lg,
      justifyContent: 'center',
    },
    bannerTitle: {
      fontSize: typography.fontSize.xs, // 12
      fontWeight: typography.fontWeight.semibold, // 600
      lineHeight: 16,
      letterSpacing: 0.6,
      textTransform: 'uppercase',
      color: colors['app-banner-title'],
      marginBottom: margin.xs,
      textAlign: 'left',
    },
    bannerSubtitle: {
      fontSize: typography.fontSize.sm, // 14
      fontWeight: typography.fontWeight.bold, // 700
      lineHeight: 20,
      letterSpacing: 0,
      color: colors['app-banner-subtitle'],
      textAlign: 'left',
    },

    pressed: { opacity: 0.85 },
  });
