import React from 'react';
import { useRouter } from 'expo-router';
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

import { DeleteRedIcon, EditIcon, PlusIcon } from '@/assets/icons';
import { Header } from '@/src/components/ui/Header';

import {
  borderRadius,
  margin,
  padding as paddingTokens,
  typography,
} from '@glen-raven/ui';
import { useTheme } from '@glen-raven/ui/themes';

import type { ShippingAddress } from './index';

interface Props {
  addresses: ShippingAddress[];
  onAdd?: () => void;
  onDelete?: (id: string) => void;
}

export default function ShippingAddressesView({
  addresses,
  onAdd,
  onDelete,
}: Props) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const dynamicStyles = styles(colors);

  const handleEdit = (id: string) => {
    const addressToEdit = addresses.find(a => a.id === id);
    if (addressToEdit) {
      router.push({
        pathname: '/updateaddress',
        params: {
          addressId: id,
          addressData: JSON.stringify(addressToEdit),
        },
      });
    }
  };

  return (
    <SafeAreaView
      style={dynamicStyles.safeArea}
      edges={['top', 'left', 'right']}
    >
      <Header
        title="Shipping Addresses"
        onBack={() => router.replace('/profile')}
        {...(onAdd
          ? {
              onRightPress: onAdd,
              rightIcon: (
                <PlusIcon
                  width={14}
                  height={14}
                  color={colors['app-primary-dark']}
                />
              ),
            }
          : {})}
      />

      <ScrollView
        contentContainerStyle={[
          dynamicStyles.content,
          { paddingBottom: insets.bottom + paddingTokens.xl },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {addresses.map(addr => (
          <View key={addr.id} style={dynamicStyles.card}>
            <View style={dynamicStyles.topSection}>
              <View style={dynamicStyles.leftInfo}>
                <Text style={dynamicStyles.nameText}>{addr.name}</Text>
                <Text style={dynamicStyles.companyText}>
                  {addr.companyName}
                </Text>
              </View>

              {addr.isDefault ? (
                <View style={dynamicStyles.defaultBadge}>
                  <Text style={dynamicStyles.defaultBadgeText}>Default</Text>
                </View>
              ) : (
                <View style={dynamicStyles.defaultBadgePlaceholder} />
              )}
            </View>

            <View style={dynamicStyles.divider} />

            <View style={dynamicStyles.bottomRow}>
              <Text style={dynamicStyles.addressText}>{addr.addressText}</Text>

              <View style={dynamicStyles.iconActions}>
                <Pressable
                  onPress={() => handleEdit(addr.id)}
                  style={({ pressed }) => [
                    dynamicStyles.iconBtn,
                    pressed && dynamicStyles.pressed,
                  ]}
                  hitSlop={10}
                >
                  <EditIcon
                    width={18}
                    height={18}
                    color={colors['app-text-muted']}
                  />
                </Pressable>

                <Pressable
                  onPress={() => onDelete?.(addr.id)}
                  style={({ pressed }) => [
                    dynamicStyles.iconBtn,
                    pressed && dynamicStyles.pressed,
                  ]}
                  hitSlop={10}
                >
                  <DeleteRedIcon
                    width={18}
                    height={18}
                    color={colors['app-danger']}
                  />
                </Pressable>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = (colors: any) =>
  StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: colors['app-bg'],
    },

    content: {
      paddingHorizontal: paddingTokens.xl,
      paddingTop: margin.xl,
      rowGap: margin.lg,
    },

    card: {
      width: '100%',
      borderRadius: borderRadius.xl,
      backgroundColor: colors['app-bg-paper'],
      padding: paddingTokens.xl,

      ...Platform.select({
        ios: {
          shadowColor: colors.foreground,
          shadowOffset: { width: 0, height: 0 },
          shadowOpacity: 0.08,
          shadowRadius: 5,
        },
        android: { elevation: 3 },
      }),
    },

    topSection: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      columnGap: 12,
    },

    leftInfo: {
      flex: 1,
      minWidth: 0,
      rowGap: margin.sm,
    },

    nameText: {
      fontSize: typography.fontSize.lg,
      fontWeight: typography.fontWeight.medium,
      color: colors['app-text-primary'],
    },

    companyText: {
      fontSize: typography.fontSize.base,
      fontWeight: typography.fontWeight.regular,
      color: colors['app-text-muted'],
    },

    defaultBadge: {
      paddingVertical: paddingTokens.xs,
      paddingHorizontal: paddingTokens.md,
      height: 24,
      borderRadius: borderRadius.full,
      backgroundColor: colors['app-input-bg'],
      alignItems: 'center',
      justifyContent: 'center',
    },

    defaultBadgeText: {
      fontSize: typography.fontSize.xs,
      fontWeight: typography.fontWeight.medium,
      color: colors['app-text-primary'],
    },

    defaultBadgePlaceholder: {
      height: 24,
      minWidth: 59,
    },

    divider: {
      marginTop: margin.lg,
      height: 1,
      backgroundColor: colors['app-divider'],
      opacity: 0.8,
    },

    bottomRow: {
      paddingTop: margin.lg,
      flexDirection: 'row',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      columnGap: 12,
    },

    addressText: {
      flex: 1,
      minWidth: 0,
      fontSize: typography.fontSize.sm,
      fontWeight: typography.fontWeight.regular,
      color: colors['app-text-muted'],
      lineHeight: 16,
    },

    iconActions: {
      flexDirection: 'row',
      alignItems: 'center',
      columnGap: margin.md,
    },

    iconBtn: {
      width: 32,
      height: 32,
      borderRadius: borderRadius.md,
      alignItems: 'center',
      justifyContent: 'center',
    },

    pressed: { opacity: 0.75 },
  });
