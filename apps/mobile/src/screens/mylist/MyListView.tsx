import React, { useMemo, useState } from 'react';
import { useRouter } from 'expo-router';
import {
  Image,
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

import { DotSeperatorIcon, PlusIcon } from '@/assets/icons';
import { Header } from '@/src/components/ui/Header';

import {
  borderRadius,
  margin,
  padding as paddingTokens,
  typography,
} from '@glen-raven/ui';
import { useTheme } from '@glen-raven/ui/themes';

import type { MyList } from './index';

interface Props {
  lists: MyList[];
  onAdd?: () => void;
  onRemoveList?: (listId: string) => void;
  onDuplicateList?: (listId: string) => void;
  onAddToCart?: (listId: string) => void;
}

function ImageTile({
  uri,
  size,
  radius,
  placeholderColor,
}: {
  uri: string;
  size: { w: number; h: number };
  radius: number;
  placeholderColor: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <View
        style={{
          width: size.w,
          height: size.h,
          borderRadius: radius,
          backgroundColor: placeholderColor,
        }}
      />
    );
  }

  return (
    <Image
      source={{ uri }}
      style={{
        width: size.w,
        height: size.h,
        borderRadius: radius,
        backgroundColor: placeholderColor,
      }}
      resizeMode="cover"
      onError={() => setFailed(true)}
    />
  );
}

export default function MyListView({
  lists,
  onAdd,
  onRemoveList,
  onDuplicateList,
  onAddToCart,
}: Props) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const dynamicStyles = styles(colors);

  const tileSize = useMemo(() => ({ w: 72.75, h: 67 }), []);
  const tileRadius = borderRadius['2xl'];

  return (
    <SafeAreaView
      style={dynamicStyles.safeArea}
      edges={['top', 'left', 'right']}
    >
      <Header
        title="My List"
        onBack={() => router.back()}
        {...(onAdd
          ? {
              onRightPress: onAdd,
              rightIcon: ({ size, color }) => (
                <PlusIcon width={size} height={size} color={color} />
              ),
            }
          : {})}
      />

      <ScrollView
        style={dynamicStyles.container}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          dynamicStyles.content,
          { paddingBottom: insets.bottom + paddingTokens.xl },
        ]}
      >
        <Text style={dynamicStyles.pageTitle}>My List</Text>

        <View style={dynamicStyles.infoCard}>
          <Text style={dynamicStyles.infoText}>
            Using the Requisition List function is a great way to quickly
            re-order the items you use every day.
          </Text>
        </View>

        {lists.map(list => {
          const itemsCount = list.items?.length ?? 0;

          return (
            <View key={list.id} style={dynamicStyles.listCard}>
              <View style={dynamicStyles.itemsSection}>
                <View style={dynamicStyles.itemsGrid}>
                  {(list.items || []).slice(0, 8).map(it => (
                    <ImageTile
                      key={it.id}
                      uri={it.imageUrl}
                      size={tileSize}
                      radius={tileRadius}
                      placeholderColor={colors['app-image-placeholder-bg']}
                    />
                  ))}
                </View>
              </View>

              <View style={dynamicStyles.metaRow}>
                <View style={dynamicStyles.metaLeft}>
                  <View style={dynamicStyles.leftTopRow}>
                    <Text style={dynamicStyles.listName} numberOfLines={1}>
                      {list.name}
                    </Text>

                    <View style={dynamicStyles.privacyBadge}>
                      <Text style={dynamicStyles.privacyBadgeText}>
                        {list.privacy}
                      </Text>
                    </View>
                  </View>

                  <View style={dynamicStyles.subRow}>
                    <Text style={dynamicStyles.subText}>
                      By {list.createdBy}
                    </Text>
                    <DotSeperatorIcon
                      width={10}
                      height={10}
                      color={colors['app-text-muted-my-list']}
                    />
                    <Text style={dynamicStyles.subText}>
                      {list.updatedAtLabel}
                    </Text>
                  </View>
                </View>

                <View style={dynamicStyles.itemsMeta}>
                  <Text style={dynamicStyles.itemsLabel}>Items</Text>
                  <Text style={dynamicStyles.itemsCount}>{itemsCount}</Text>
                </View>
              </View>

              <View style={dynamicStyles.actionsRow}>
                <Pressable
                  onPress={() => onRemoveList?.(list.id)}
                  style={({ pressed }) => [
                    dynamicStyles.actionBtn,
                    pressed && dynamicStyles.pressed,
                  ]}
                >
                  <Text
                    style={[dynamicStyles.actionText, dynamicStyles.removeText]}
                  >
                    Remove List
                  </Text>
                </Pressable>

                <View style={dynamicStyles.actionDivider} />

                <Pressable
                  onPress={() => onDuplicateList?.(list.id)}
                  style={({ pressed }) => [
                    dynamicStyles.actionBtn,
                    pressed && dynamicStyles.pressed,
                  ]}
                >
                  <Text style={dynamicStyles.actionText}>Duplicate List</Text>
                </Pressable>

                <View style={dynamicStyles.actionDivider} />

                <Pressable
                  onPress={() => onAddToCart?.(list.id)}
                  style={({ pressed }) => [
                    dynamicStyles.actionBtn,
                    pressed && dynamicStyles.pressed,
                  ]}
                >
                  <Text style={dynamicStyles.actionText}>Add to Cart</Text>
                </Pressable>
              </View>
            </View>
          );
        })}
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
    container: {
      flex: 1,
    },
    content: {
      paddingHorizontal: paddingTokens.xl,
      paddingTop: margin.lg,
    },

    pageTitle: {
      fontSize: typography.fontSize.lg,
      fontWeight: typography.fontWeight.medium,
      color: colors['app-login-title'],
      marginBottom: margin.md,
    },

    infoCard: {
      width: '100%',
      minHeight: 56,
      borderRadius: borderRadius.lg,
      padding: paddingTokens.lg,
      backgroundColor: colors['app-warning-bg'],
      marginBottom: margin.lg,
    },
    infoText: {
      fontSize: typography.fontSize.sm,
      fontWeight: typography.fontWeight.medium,
      color: colors['app-warning-text'],
    },

    listCard: {
      width: '100%',
      borderRadius: borderRadius.lg,
      backgroundColor: colors['app-bg'],
      padding: paddingTokens.lg,
      marginBottom: margin.lg,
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

    itemsSection: {
      width: '100%',
      borderRadius: borderRadius.lg,
      backgroundColor: colors['app-list-items-bg'],
      padding: paddingTokens.md,
      overflow: 'hidden',
      marginBottom: margin.md,
    },
    itemsGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      rowGap: 14,
      columnGap: 14,
    },

    metaRow: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      marginBottom: margin.md,
      columnGap: 12,
    },
    metaLeft: {
      flex: 1,
      minWidth: 0,
    },
    leftTopRow: {
      flexDirection: 'row',
      alignItems: 'center',
      columnGap: 8,
    },
    listName: {
      flex: 1,
      minWidth: 0,
      fontSize: typography.fontSize.base,
      fontWeight: typography.fontWeight.medium,
      color: colors['app-login-title'],
    },

    privacyBadge: {
      height: 17,
      paddingHorizontal: 10,
      borderRadius: borderRadius.full,
      backgroundColor: colors['app-badge-bg'],
      alignItems: 'center',
      justifyContent: 'center',
    },
    privacyBadgeText: {
      fontSize: typography.fontSize.xs,
      fontWeight: typography.fontWeight.medium,
      color: colors['app-badge-text'],
    },

    subRow: {
      marginTop: margin.sm,
      flexDirection: 'row',
      alignItems: 'center',
      columnGap: 6,
    },
    subText: {
      fontSize: typography.fontSize.xs,
      fontWeight: typography.fontWeight.medium,
      color: colors['app-text-muted-my-list'],
    },

    itemsMeta: {
      alignItems: 'flex-start',
    },
    itemsLabel: {
      fontSize: typography.fontSize.base,
      fontWeight: typography.fontWeight.medium,
      color: colors['app-login-title'],
    },
    itemsCount: {
      marginTop: 6,
      fontSize: typography.fontSize.xs,
      fontWeight: typography.fontWeight.medium,
      color: colors['app-text-muted-my-list'],
    },

    actionsRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: 7,
    },
    actionBtn: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: 10,
    },
    actionDivider: {
      width: 1,
      alignSelf: 'stretch',
      backgroundColor: colors['app-divider'],
      opacity: 0.8,
    },
    actionText: {
      fontSize: typography.fontSize.xs,
      fontWeight: typography.fontWeight.medium,
      textAlign: 'center',
      color: colors['app-login-title'],
    },
    removeText: {
      color: colors['app-danger-text'],
    },

    pressed: { opacity: 0.85 },
  });
