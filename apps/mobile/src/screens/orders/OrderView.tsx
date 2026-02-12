// apps/mobile/src/screens/orders/OrderView.tsx
import React, { useMemo } from 'react';
import { useRouter } from 'expo-router';
import {
  Image,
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

import { Header } from '@/src/components/ui/Header';
import ButtonIcon from '@/src/components/ui/ButtonIcon';

import {
  InvoiceSheetIcon,
  DownloadIcon,
  StoreGreenIcon,
  TruckSmallGreyIcon,
  EyeWhiteIcon,
  RepeatIcon,
  ArrowForwardIcon,
} from '@/assets/icons';

import {
  borderRadius,
  margin,
  padding as paddingTokens,
  typography,
} from '@glen-raven/ui';
import { useTheme } from '@glen-raven/ui/themes';

export type OrderStatusFilter =
  | 'all'
  | 'processing'
  | 'shipped'
  | 'ready'
  | 'delivered';

export type OrderStatus =
  | 'PROCESSING'
  | 'SHIPPED'
  | 'READY_FOR_PICKUP'
  | 'DELIVERED';

export type Order =
  | {
      // Active order model
      id: string;
      status: Exclude<OrderStatus, 'DELIVERED'>;
      dateLabel: string;
      itemsLabel: string;
      amountLabel: string;
      images: string[];
      moreCount: number;
      infoType: 'shipping' | 'pickup';
      shippingInfo?: { arrivingDate: string; location: string };
      pickupInfo?: { availableFrom: string; location: string };
    }
  | {
      // History order model
      id: string;
      status: 'DELIVERED';
      deliveredLabel: string; // "Delivered Dec 28, 2023"
      amountLabel: string; // "$840.00"
      historyImages: string[];
    };

type Props = {
  selectedStatus: OrderStatusFilter;
  onChangeStatus: (s: OrderStatusFilter) => void;
  orders: Order[];
};

const FILTERS: { key: OrderStatusFilter; label: string }[] = [
  { key: 'all', label: 'All Orders' },
  { key: 'processing', label: 'Processing' },
  { key: 'shipped', label: 'Shipped' },
  { key: 'ready', label: 'Ready' },
  { key: 'delivered', label: 'Delivered' },
];

const isHistory = (o: Order): o is Extract<Order, { status: 'DELIVERED' }> =>
  o.status === 'DELIVERED';

const isActive = (
  o: Order
): o is Exclude<Order, Extract<Order, { status: 'DELIVERED' }>> =>
  o.status !== 'DELIVERED';

export default function OrdersView({
  selectedStatus,
  onChangeStatus,
  orders,
}: Props) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const s = styles(colors);

  const activeOrders = useMemo(() => orders.filter(isActive), [orders]);
  const historyOrders = useMemo(() => orders.filter(isHistory), [orders]);

  const visibleActiveOrders = useMemo(() => {
    if (selectedStatus === 'all') return activeOrders;

    if (selectedStatus === 'processing')
      return activeOrders.filter(o => o.status === 'PROCESSING');

    if (selectedStatus === 'shipped')
      return activeOrders.filter(o => o.status === 'SHIPPED');

    if (selectedStatus === 'ready')
      return activeOrders.filter(o => o.status === 'READY_FOR_PICKUP');

    // if user selects Delivered, we show none in top cards (they appear in history)
    return [];
  }, [activeOrders, selectedStatus]);

  const visibleHistoryOrders = useMemo(() => {
    if (selectedStatus === 'delivered') return historyOrders;
    if (selectedStatus === 'all') return historyOrders;
    return [];
  }, [historyOrders, selectedStatus]);

  return (
    <SafeAreaView style={s.safeArea} edges={['top', 'left', 'right']}>
      <Header title="Orders" onBack={() => router.back()} />

      <ScrollView
        style={s.scroll}
        contentContainerStyle={[
          s.scrollContent,
          { paddingBottom: insets.bottom + paddingTokens.xl },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Filter Chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={s.chipsRow}
        >
          {FILTERS.map(f => {
            const isSelected = selectedStatus === f.key;
            return (
              <Pressable
                key={f.key}
                onPress={() => onChangeStatus(f.key)}
                style={[
                  s.chipBase,
                  isSelected ? s.chipSelected : s.chipUnselected,
                ]}
              >
                <Text
                  style={isSelected ? s.chipTextSelected : s.chipTextUnselected}
                >
                  {f.label}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        {/* Active Orders */}
        <View style={s.cardsWrap}>
          {visibleActiveOrders.map(order => (
            <View key={order.id} style={s.card}>
              <Pressable
                key={order.id}
                onPress={() =>
                  router.push({
                    pathname: '/orderdetails',
                    params: { orderId: order.id },
                  })
                }
                style={s.card}
              >
                <View style={s.cardInner}>
                  <View style={s.cardTopRow}>
                    <View style={s.cardTopLeft}>
                      <Text style={s.cardLabel}>ORDER</Text>
                      <Text style={s.cardTitle}>Order #{order.id}</Text>
                    </View>

                    {order.status === 'SHIPPED' ? (
                      <View style={s.statusPillShipped}>
                        <Text style={s.statusTextShipped}>SHIPPED</Text>
                      </View>
                    ) : (
                      <View style={s.statusPillReady}>
                        <Text style={s.statusTextReady}>READY FOR PICKUP</Text>
                      </View>
                    )}
                  </View>

                  <View style={s.divider} />

                  <View style={s.metaRow}>
                    <View style={s.metaCol}>
                      <Text style={s.metaLabel}>DATE</Text>
                      <Text style={s.metaValue}>{order.dateLabel}</Text>
                    </View>

                    <View style={s.metaCol}>
                      <Text style={s.metaLabel}>TOTAL ITEMS</Text>
                      <Text style={s.metaValue}>{order.itemsLabel}</Text>
                    </View>

                    <View style={s.metaCol}>
                      <Text style={s.metaLabel}>AMOUNT</Text>
                      <Text style={s.metaValue}>{order.amountLabel}</Text>
                    </View>
                  </View>

                  <View style={s.divider} />

                  <View style={s.imagesRow}>
                    {order.images.map((uri, idx) => (
                      <Image
                        key={`${order.id}-img-${idx}`}
                        source={{ uri }}
                        style={s.productImg}
                        resizeMode="cover"
                      />
                    ))}

                    <View style={s.moreTile}>
                      <Text style={s.moreText}>+{order.moreCount}</Text>
                    </View>
                  </View>

                  {/* Info card */}
                  {order.infoType === 'shipping' ? (
                    <View style={s.infoCardShipping}>
                      <TruckSmallGreyIcon width={17} height={12} />
                      <Text style={s.infoTextShipping}>
                        {'Arriving by '}
                        <Text style={s.infoBoldShipping}>
                          {order.shippingInfo?.arrivingDate ?? 'Jan 22'}
                        </Text>
                        {' · '}
                        {order.shippingInfo?.location ?? 'Memphis Hub'}
                      </Text>
                    </View>
                  ) : (
                    <View style={s.infoCardPickup}>
                      <StoreGreenIcon width={16} height={14} />
                      <Text style={s.infoTextPickup}>
                        {'Pickup available from '}
                        <Text style={s.infoBoldPickup}>
                          {order.pickupInfo?.availableFrom ?? 'Jan 20'}
                        </Text>
                        {' at\n'}
                        {order.pickupInfo?.location ?? 'Warehouse A'}
                      </Text>
                    </View>
                  )}

                  {/* Actions row */}
                  <View style={s.actionsRow}>
                    <View style={s.primaryActionWrap}>
                      {order.infoType === 'shipping' ? (
                        <ButtonIcon
                          title="Track Order"
                          onPress={() => {}}
                          variant="primary"
                          size="medium"
                          fullWidth
                          leftIcon={<EyeWhiteIcon width={17} height={12} />}
                          containerStyle={s.primaryBtnContainer}
                          textStyle={s.primaryBtnText}
                        />
                      ) : (
                        <ButtonIcon
                          title="Pickup Details"
                          onPress={() => {}}
                          variant="secondary"
                          size="medium"
                          fullWidth
                          containerStyle={s.pickupOutlineBtnContainer}
                          textStyle={s.pickupOutlineBtnText}
                        />
                      )}
                    </View>

                    <Pressable onPress={() => {}} style={s.iconButton}>
                      {order.infoType === 'shipping' ? (
                        <InvoiceSheetIcon width={20} height={24} />
                      ) : (
                        <DownloadIcon width={14} height={14} />
                      )}
                    </Pressable>
                  </View>
                </View>
              </Pressable>
            </View>
          ))}
        </View>

        {/* Recent History (from same orders array) */}
        {visibleHistoryOrders.length > 0 ? (
          <View style={s.historySection}>
            <Text style={s.historyTitle}>RECENT HISTORY</Text>

            <View style={s.historyCardsWrap}>
              {visibleHistoryOrders.map(h => (
                <View key={h.id} style={s.historyCard}>
                  <View style={s.historyTopRow}>
                    <View style={s.historyLeft}>
                      <Text style={s.historyMainText}>Order #{h.id}</Text>
                      <Text style={s.historySubText}>
                        {h.deliveredLabel} • {h.amountLabel}
                      </Text>
                    </View>

                    <View style={s.historyCompletedPill}>
                      <Text style={s.historyCompletedText}>COMPLETED</Text>
                    </View>
                  </View>

                  <View style={s.historyBottomRow}>
                    <View style={s.historyImagesRow}>
                      {h.historyImages.map((uri, idx) => (
                        <Image
                          key={`${h.id}-himg-${idx}`}
                          source={{ uri }}
                          style={s.historyImg}
                          resizeMode="cover"
                        />
                      ))}
                    </View>

                    <Pressable onPress={() => {}} style={s.reorderCta}>
                      <Text style={s.reorderText}>REORDER</Text>
                      <RepeatIcon width={10} height={10} />
                    </Pressable>
                  </View>
                </View>
              ))}
            </View>
          </View>
        ) : null}

        {/* Pagination selector */}
        <Pressable onPress={() => {}} style={s.paginationRow}>
          <Text style={s.paginationText}>Showing 1-4 of 82 orders</Text>
          <View style={s.paginationIcon}>
            <ArrowForwardIcon width={14} height={14} />
          </View>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = (colors: any) =>
  StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: colors['app-bg'] },
    scroll: { flex: 1 },
    scrollContent: {
      paddingHorizontal: paddingTokens.lg,
      paddingTop: paddingTokens.lg,
    },

    chipsRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: paddingTokens.sm,
      paddingVertical: paddingTokens.sm,
    },
    chipBase: {
      alignSelf: 'flex-start',
      borderRadius: borderRadius.full,
      paddingVertical: paddingTokens.sm,
      paddingHorizontal: paddingTokens.xl,
      shadowColor: colors['app-orders-chip-shadow'],
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 1,
      shadowRadius: 2,
      elevation: 2,
    },
    chipSelected: {
      backgroundColor: colors['app-orders-chip-selected-bg'],
      borderWidth: 0,
    },
    chipUnselected: {
      backgroundColor: colors['app-orders-chip-unselected-bg'],
      borderColor: colors['app-orders-chip-unselected-border'],
      borderWidth: 3,
    },
    chipTextSelected: {
      fontSize: typography.fontSize.base,
      lineHeight: 20,
      fontWeight: typography.fontWeight.medium,
      color: colors['app-orders-chip-selected-text'],
      textAlign: 'center',
    },
    chipTextUnselected: {
      fontSize: typography.fontSize.base,
      lineHeight: 20,
      fontWeight: typography.fontWeight.medium,
      color: colors['app-orders-chip-unselected-text'],
      textAlign: 'center',
    },

    cardsWrap: { marginTop: margin.lg, gap: margin.lg },
    card: {
      borderRadius: borderRadius.lg,
      backgroundColor: 'transparent',
      borderColor: colors['app-orders-card-divider'],
      borderWidth: 1,
      shadowColor: colors['app-orders-card-shadow'],
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 1,
      shadowRadius: 2,
      elevation: 2,
      marginBottom: 10,
      padding: 5,
    },
    cardInner: {
      backgroundColor: colors['app-orders-card-bg'],
      borderRadius: borderRadius.lg,
      overflow: 'hidden',
    },

    cardTopRow: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      paddingHorizontal: paddingTokens.lg,
      paddingTop: paddingTokens.lg,
      paddingBottom: paddingTokens.md,
      gap: paddingTokens.md,
    },
    cardTopLeft: { flex: 1 },
    cardLabel: {
      fontSize: 10,
      lineHeight: 15,
      fontWeight: typography.fontWeight.bold,
      letterSpacing: 1,
      textTransform: 'uppercase',
      color: colors['app-orders-card-label'],
      marginBottom: margin.xs,
    },
    cardTitle: {
      fontSize: typography.fontSize['2xl'],
      lineHeight: 28,
      fontWeight: typography.fontWeight.bold,
      color: colors['app-orders-card-title'],
    },

    statusPillShipped: {
      alignSelf: 'flex-start',
      paddingVertical: 4,
      paddingHorizontal: 10,
      borderRadius: borderRadius.sm,
      backgroundColor: colors['app-order-status-shipped-bg'],
    },
    statusTextShipped: {
      fontSize: 12,
      lineHeight: 16,
      fontWeight: typography.fontWeight.bold,
      textTransform: 'uppercase',
      color: colors['app-order-status-shipped-text'],
    },
    statusPillReady: {
      alignSelf: 'flex-start',
      paddingVertical: 4,
      paddingHorizontal: 10,
      borderRadius: borderRadius.sm,
      backgroundColor: colors['app-order-status-ready-bg'],
    },
    statusTextReady: {
      fontSize: 12,
      lineHeight: 16,
      fontWeight: typography.fontWeight.bold,
      textTransform: 'uppercase',
      color: colors['app-order-status-ready-text'],
    },

    divider: {
      height: 1,
      backgroundColor: colors['app-orders-card-divider'],
      margin: 10,
    },

    metaRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingHorizontal: paddingTokens.lg,
      paddingBottom: paddingTokens.md,
      gap: paddingTokens.md,
    },
    metaCol: { flex: 1 },
    metaLabel: {
      fontSize: 10,
      lineHeight: 15,
      fontWeight: typography.fontWeight.medium,
      textTransform: 'uppercase',
      color: colors['app-orders-card-label'],
      marginBottom: margin.xs,
    },
    metaValue: {
      fontSize: typography.fontSize.base,
      lineHeight: 20,
      fontWeight: typography.fontWeight.semibold,
      color: colors['app-orders-card-title'],
    },

    imagesRow: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: paddingTokens.lg,
      paddingBottom: paddingTokens.lg,
      gap: paddingTokens.sm,
    },
    productImg: {
      width: 48,
      height: 48,
      borderRadius: borderRadius.lg,
      backgroundColor: colors['app-orders-image-placeholder-bg'],
    },
    moreTile: {
      width: 48,
      height: 48,
      borderRadius: borderRadius.lg,
      backgroundColor: colors['app-orders-more-tile-bg'],
      alignItems: 'center',
      justifyContent: 'center',
    },
    moreText: {
      fontSize: 12,
      lineHeight: 16,
      fontWeight: typography.fontWeight.bold,
      color: colors['app-orders-card-label'],
    },

    infoCardShipping: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: paddingTokens.sm,
      marginHorizontal: paddingTokens.lg,
      marginTop: paddingTokens.lg,
      paddingVertical: paddingTokens.xl,
      paddingHorizontal: paddingTokens.lg,
      borderRadius: borderRadius.md,
      backgroundColor: colors['app-surface-subtle'],
    },
    infoTextShipping: {
      flex: 1,
      fontSize: typography.fontSize.base,
      lineHeight: 20,
      fontWeight: typography.fontWeight.normal,
      color: colors['app-text-secondary'],
    },
    infoBoldShipping: {
      fontWeight: typography.fontWeight.bold,
      color: colors['app-text-secondary'],
    },

    infoCardPickup: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: paddingTokens.sm,
      marginHorizontal: paddingTokens.lg,
      marginTop: paddingTokens.lg,
      paddingVertical: paddingTokens.xl,
      paddingHorizontal: paddingTokens.lg,
      borderRadius: borderRadius.md,
      backgroundColor: colors['app-order-pickup-bg'],
      borderWidth: 1,
      borderColor: colors['app-order-pickup-border'],
    },
    infoTextPickup: {
      flex: 1,
      fontSize: typography.fontSize.base,
      lineHeight: 20,
      fontWeight: typography.fontWeight.normal,
      color: colors['app-order-pickup-text'],
    },
    infoBoldPickup: {
      fontWeight: typography.fontWeight.bold,
      color: colors['app-order-pickup-text'],
    },

    actionsRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: paddingTokens.sm,
      paddingHorizontal: paddingTokens.lg,
      paddingTop: paddingTokens.lg,
      paddingBottom: paddingTokens.lg,
      marginTop: 10,
    },
    primaryActionWrap: { flex: 1 },
    iconButton: {
      width: 48,
      height: 48,
      borderRadius: borderRadius.md,
      backgroundColor: colors['app-orders-more-tile-bg'],
      alignItems: 'center',
      justifyContent: 'center',
      marginLeft: 4,
    },

    primaryBtnContainer: { borderRadius: borderRadius.md },
    primaryBtnText: {
      fontSize: typography.fontSize.base,
      lineHeight: 20,
      fontWeight: typography.fontWeight.bold,
    },

    pickupOutlineBtnContainer: {
      backgroundColor: colors['app-orders-chip-unselected-bg'],
      borderColor: colors['app-orders-chip-selected-bg'],
      borderWidth: 3,
      borderRadius: borderRadius.md,
      minHeight: 48,
    },
    pickupOutlineBtnText: {
      fontSize: typography.fontSize.base,
      lineHeight: 20,
      fontWeight: typography.fontWeight.bold,
      color: colors['app-orders-chip-selected-bg'],
    },

    historySection: { marginTop: margin.xl },
    historyTitle: {
      fontSize: typography.fontSize.base,
      lineHeight: 20,
      fontWeight: typography.fontWeight.bold,
      letterSpacing: 1.4,
      textTransform: 'uppercase',
      color: colors['app-orders-card-label'],
      marginBottom: margin.xl,
    },
    historyCardsWrap: { gap: margin.lg },
    historyCard: {
      backgroundColor: colors['app-orders-card-bg'],
      borderRadius: borderRadius.lg,
      borderWidth: 1,
      borderColor: colors['app-orders-card-divider'],
      paddingHorizontal: paddingTokens.lg,
      paddingVertical: paddingTokens.lg,
    },
    historyTopRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: paddingTokens.md,
    },
    historyLeft: { flex: 1 },
    historyMainText: {
      fontSize: 16,
      lineHeight: 24,
      fontWeight: typography.fontWeight.bold,
      color: colors['app-text-secondary'],
      marginBottom: 2,
    },
    historySubText: {
      fontSize: 12,
      lineHeight: 16,
      fontWeight: typography.fontWeight.normal,
      color: colors['app-orders-card-label'],
    },
    historyCompletedPill: {
      alignSelf: 'flex-start',
      paddingVertical: 2,
      paddingHorizontal: 8,
      borderRadius: borderRadius.sm,
      backgroundColor: colors['app-orders-more-tile-bg'],
    },
    historyCompletedText: {
      fontSize: 10,
      lineHeight: 15,
      fontWeight: typography.fontWeight.bold,
      textTransform: 'uppercase',
      color: colors['app-orders-chip-unselected-text'],
    },

    historyBottomRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: margin.lg,
    },
    historyImagesRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 0,
      marginLeft: 5,
    },
    historyImg: {
      width: 32,
      height: 32,
      marginLeft: -5,
      borderRadius: borderRadius.full,
      backgroundColor: colors['app-orders-image-placeholder-bg'],
    },
    reorderCta: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      paddingVertical: 6,
      paddingHorizontal: 8,
      borderRadius: borderRadius.md,
    },
    reorderText: {
      fontSize: 12,
      lineHeight: 16,
      fontWeight: typography.fontWeight.bold,
      color: colors['app-orders-chip-selected-bg'],
      textAlign: 'center',
    },

    paginationRow: {
      marginTop: margin.xl,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      paddingVertical: paddingTokens.md,
    },
    paginationText: {
      fontSize: typography.fontSize.base,
      lineHeight: 20,
      fontWeight: typography.fontWeight.medium,
      color: colors['app-orders-card-label'],
      textAlign: 'center',
    },
    paginationIcon: { transform: [{ rotate: '90deg' }], opacity: 0.9 },
  });
