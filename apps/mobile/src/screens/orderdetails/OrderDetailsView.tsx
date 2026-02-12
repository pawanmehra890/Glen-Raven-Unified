import React, { useEffect, useMemo, useRef } from 'react';
import {
  Animated,
  Easing,
  Image,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import {
  BackArrowIcon,
  DownloadIcon,
  ShareIcon,
  MixedFulfillmentIcon,
  InfoOrangeIcon,
  GreenCheckCircleIcon,
  WarehouseGreenIcon,
  ClockIcon,
  CalendarIcon,
  ItemsProcessingIcon,
  ChatIcon,
} from '@/assets/icons';

import { useTheme } from '@glen-raven/ui/themes';
import {
  borderRadius,
  margin,
  padding,
  typography,
} from '@glen-raven/ui/themes/tokens';

type Props = {
  orderId: string;
  statusLabel: string;
  onBack: () => void;
};

export default function OrderDetailsView({
  orderId,
  statusLabel,
  onBack,
}: Props) {
  const { colors } = useTheme();
  const s = styles(colors);

  // Demo-only (wire API later)
  const totalAmountLabel = '$12,450.00';
  const progressPercent = 60;
  const safeProgress = Math.max(0, Math.min(100, progressPercent));

  const belowCardText = 'ITEMS READY FOR PICKUP';

  // Progress animation
  const progressAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    progressAnim.setValue(0);
    Animated.timing(progressAnim, {
      toValue: safeProgress,
      duration: 750,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
  }, [progressAnim, safeProgress]);

  const progressWidth = useMemo(
    () =>
      progressAnim.interpolate({
        inputRange: [0, 100],
        outputRange: ['0%', '100%'],
        extrapolate: 'clamp',
      }),
    [progressAnim]
  );

  return (
    <SafeAreaView style={s.safeArea}>
      {/* Header */}
      <View style={s.headerContainer}>
        <Pressable onPress={onBack} style={s.backButton} hitSlop={10}>
          <BackArrowIcon
            width={24}
            height={24}
            color={colors['app-primary-dark']}
          />
        </Pressable>

        <View style={s.headerRight}>
          <Text style={s.headerTitle} numberOfLines={1} ellipsizeMode="tail">
            {`Order #${orderId}`}
          </Text>

          <View style={s.statusPill}>
            <Text style={s.statusText} numberOfLines={1}>
              {statusLabel}
            </Text>
          </View>
        </View>
      </View>

      {/* Body */}
      <ScrollView
        style={s.scroll}
        contentContainerStyle={s.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Mixed Fulfillment Card */}
        <View style={s.card}>
          {/* Top content (padding 16) */}
          <View style={s.cardTopContent}>
            <View style={s.summaryTopRow}>
              <View style={s.summaryLeft}>
                <Text style={s.totalLabel}>Total Amount</Text>
                <Text style={s.totalAmount}>{totalAmountLabel}</Text>
              </View>

              <View style={s.mixedPill}>
                <MixedFulfillmentIcon
                  width={10}
                  height={11}
                  color={colors['app-primary-dark']}
                />
                <Text style={s.mixedText}>Mixed Fulfillment</Text>
              </View>
            </View>

            <View style={s.progressHeaderRow}>
              <Text style={s.progressLabel}>Fulfillment Progress</Text>
              <Text style={s.progressCount}>4 of 7 items</Text>
            </View>

            <View style={s.progressTrack}>
              <Animated.View
                style={[s.progressFill, { width: progressWidth }]}
              />
            </View>

            <View style={s.infoRow}>
              <InfoOrangeIcon width={14} height={14} />
              <Text style={s.infoText} numberOfLines={2}>
                Remaining items in processing at Factory 2
              </Text>
            </View>
          </View>

          {/* Footer slab (touches card edges) */}
          <View style={s.cardFooterSlab}>
            <Pressable style={s.footerBtn} onPress={() => {}}>
              <DownloadIcon width={20} height={20} />
              <Text style={s.footerBtnText}>Invoice</Text>
            </Pressable>

            <Pressable style={s.footerBtn} onPress={() => {}}>
              <ShareIcon width={20} height={20} />
              <Text style={s.footerBtnText}>Share</Text>
            </Pressable>
          </View>
        </View>

        {/* Green row */}
        <View style={s.greenRow}>
          <GreenCheckCircleIcon
            width={25}
            height={28}
            color={colors?.['app-success'] || '#16A34A'}
          />
          <Text style={s.greenRowText} numberOfLines={1}>
            {belowCardText}
          </Text>
        </View>

        {/* Warehouse Card */}
        <View style={s.warehouseCard}>
          <View style={s.warehouseRow}>
            <View style={s.warehouseIconWrap}>
              <WarehouseGreenIcon width={20} height={18} />
            </View>

            <View style={s.warehouseMid}>
              <Text style={s.warehouseTitle} numberOfLines={1}>
                Warehouse A - Dock 4
              </Text>
              <Text style={s.warehouseSub} numberOfLines={1}>
                Industrial Zone East, Lot 12
              </Text>

              <View style={s.metaRow}>
                <View style={s.metaItem}>
                  <ClockIcon
                    width={14}
                    height={15}
                    color={colors?.['app-icon-muted'] || '#94A3B8'}
                  />
                  <Text style={s.metaText}>Oct 24, 2023</Text>
                </View>

                <View style={s.metaItem}>
                  <CalendarIcon
                    width={15}
                    height={15}
                    color={colors?.['app-icon-muted'] || '#94A3B8'}
                  />
                  <Text style={s.metaText}>09:00 - 17:00</Text>
                </View>
              </View>
            </View>

            <Pressable onPress={() => {}} style={s.directionsBtn}>
              <Text style={s.directionsText}>DIRECTIONS</Text>
            </Pressable>
          </View>
        </View>

        {/* Item Cards */}
        <View style={s.sectionWrap}>
          {/* Card 1 */}
          <View style={s.card}>
            <View style={s.itemCardContent}>
              <ItemRow
                imageUri="https://cdn.pixabay.com/photo/2013/11/18/06/24/old-barn-hinge-212456_1280.jpg"
                title="Stainless Steel Hinges - Heavy Duty"
                subtitle="SKU: HW-882-SH"
                qty="1,200 Units"
                price="$3,600.00"
                styles={s}
              />
            </View>
          </View>

          {/* Card 2 */}
          <View style={s.card}>
            <View style={s.itemCardContent}>
              <ItemRow
                imageUri="https://cdn.pixabay.com/photo/2016/10/24/22/21/rolls-of-fabric-1767504_1280.jpg"
                title="Premium Cotton Bundle"
                subtitle="Color: Navy Midnight | 500 yds"
                qty="3 rolls"
                price="$4,850.00"
                styles={s}
              />
            </View>
          </View>

          {/* Separator */}
          <View style={s.separatorRow}>
            <ItemsProcessingIcon width={20} height={20} />
            <Text style={s.separatorText}>Items Processing</Text>
          </View>

          {/* Card 3 */}
          <View style={s.card}>
            <View style={s.itemCardContent}>
              <ItemRow
                imageUri="https://cdn.pixabay.com/photo/2017/11/04/21/09/textile-2918844_1280.jpg"
                title="Eco-Thread Recycled Polyester"
                subtitle="Est. Completion: Oct 28"
                qty="400 Yards"
                price="$2,400.00"
                styles={s}
              />
            </View>
          </View>

          <View style={s.bottomSpacer} />
        </View>
      </ScrollView>

      {/* Sticky Bottom Bar */}
      <View style={s.stickyBar}>
        <Pressable style={s.trackBtn} onPress={() => {}}>
          <Text style={s.trackBtnText}>Track Order</Text>
        </Pressable>

        <Pressable style={s.chatBtn} onPress={() => {}}>
          <ChatIcon
            width={20}
            height={20}
            color={colors['app-orders-card-title'] || '#0F172A'}
          />
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

function ItemRow({
  imageUri,
  title,
  subtitle,
  qty,
  price,
  styles,
}: {
  imageUri: string;
  title: string;
  subtitle: string;
  qty: string;
  price: string;
  styles: any;
}) {
  return (
    <View style={styles.itemRow}>
      <View style={styles.itemImageWrap}>
        <Image
          source={{ uri: imageUri }}
          style={styles.itemImage}
          resizeMode="cover"
        />
      </View>

      <View style={styles.itemContent}>
        <Text style={styles.itemTitle} numberOfLines={2}>
          {title}
        </Text>

        <Text style={styles.itemSub} numberOfLines={1}>
          {subtitle}
        </Text>

        <View style={styles.itemBottomRow}>
          <Text style={styles.itemQty} numberOfLines={1}>
            {qty}
          </Text>

          <Text style={styles.itemPrice} numberOfLines={1}>
            {price}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = (colors: any) =>
  StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: colors['app-bg'] },

    scroll: { flex: 1 },
    scrollContent: {
      paddingHorizontal: padding.xl,
      paddingTop: margin.lg,
      paddingBottom: 140, // space for sticky bar
    },

    // Header
    headerContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: padding.xl,
      paddingVertical: padding.md,
      marginTop: margin.md,
    },
    backButton: {
      width: 40,
      height: 40,
      borderRadius: borderRadius['2xl'],
      backgroundColor: colors['app-bg-paper'],
      alignItems: 'center',
      justifyContent: 'center',
    },
    headerRight: {
      flex: 1,
      alignItems: 'flex-end',
      justifyContent: 'center',
      marginLeft: margin.md,
    },
    headerTitle: {
      fontSize: typography.fontSize.lg,
      fontWeight: typography.fontWeight.semibold,
      color: colors['app-text-primary'],
      textAlign: 'right',
    },
    statusPill: {
      marginTop: margin.sm,
      paddingHorizontal: 8,
      paddingVertical: 2,
      borderRadius: borderRadius.sm,
      backgroundColor: colors['app-orders-more-tile-bg'] || '#F1F5F9',
      alignSelf: 'flex-end',
    },
    statusText: {
      fontSize: 10,
      lineHeight: 15,
      fontWeight: typography.fontWeight.bold,
      letterSpacing: 0.5,
      textTransform: 'uppercase',
      color: colors['app-warning-text'] || '#D97706',
      textAlign: 'right',
    },

    // Shared card style (Orders card style)
    card: {
      borderRadius: 12,
      backgroundColor: colors['app-bg-paper'] || '#FFFFFF',
      borderWidth: 1,
      borderColor: colors['app-orders-card-divider'] || '#E2E8F0',

      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 2,
      elevation: 2,

      overflow: 'hidden',
      marginBottom: margin.lg,
    },

    // Mixed fulfillment top content padding 16
    cardTopContent: {
      paddingHorizontal: 16,
      paddingTop: 16,
      paddingBottom: 16,
    },

    summaryTopRow: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      gap: 12,
    },
    summaryLeft: { flex: 1 },

    totalLabel: {
      fontSize: 14,
      lineHeight: 20,
      fontWeight: typography.fontWeight.medium,
      color: colors['app-orders-card-label'] || '#64748B',
    },
    totalAmount: {
      marginTop: 2,
      fontSize: 24,
      lineHeight: 32,
      fontWeight: typography.fontWeight.normal,
      color: colors['app-orders-card-title'] || '#0F172A',
    },

    mixedPill: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: 6,
      paddingHorizontal: 12,
      gap: 4,
      borderRadius: 9999,
      backgroundColor: 'rgba(19, 109, 236, 0.1)',
      height: 28,
    },
    mixedText: {
      fontSize: 12,
      lineHeight: 16,
      fontWeight: typography.fontWeight.bold,
      color: colors['app-primary-dark'] || '#00012B',
    },

    progressHeaderRow: {
      marginTop: 14,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    progressLabel: {
      fontSize: 14,
      lineHeight: 20,
      fontWeight: typography.fontWeight.semibold,
      color: colors['app-orders-chip-unselected-text'] || '#475569',
    },
    progressCount: {
      fontSize: 14,
      lineHeight: 20,
      fontWeight: typography.fontWeight.bold,
      color: colors['app-primary-dark'] || '#00012B',
    },
    progressTrack: {
      marginTop: 10,
      height: 10,
      borderRadius: 9999,
      backgroundColor: colors['app-orders-more-tile-bg'] || '#F1F5F9',
      overflow: 'hidden',
    },
    progressFill: {
      height: '100%',
      borderRadius: 9999,
      backgroundColor: colors['app-primary-dark'] || '#00012B',
    },

    infoRow: {
      marginTop: 12,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    },
    infoText: {
      flex: 1,
      fontSize: 12,
      lineHeight: 16,
      fontWeight: typography.fontWeight.normal,
      color: colors['app-orders-card-label'] || '#64748B',
    },

    // Footer slab: touches edges, background = divider color, no “card padding”
    cardFooterSlab: {
      backgroundColor: colors['app-orders-card-divider'] || '#E2E8F0',
      padding: 16,
      flexDirection: 'row',
      gap: 12,
    },
    footerBtn: {
      flex: 1,
      height: 42,
      borderRadius: 8,
      backgroundColor: colors['app-bg-paper'] || '#FFFFFF',
      borderWidth: 1,
      borderColor: colors['app-orders-card-divider'] || '#E2E8F0',

      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,

      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 2,
      elevation: 1,
    },
    footerBtnText: {
      fontSize: 14,
      lineHeight: 20,
      fontWeight: typography.fontWeight.bold,
      color: colors['app-orders-card-title'] || '#0F172A',
      textAlign: 'center',
    },

    // Green row
    greenRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      marginBottom: margin.xl,
    },
    greenRowText: {
      flex: 1,
      fontSize: 14,
      lineHeight: 20,
      fontWeight: typography.fontWeight.bold,
      color: colors['app-orders-card-title'] || '#0F172A',
      textTransform: 'uppercase',
    },

    // Warehouse card per spec
    warehouseCard: {
      borderRadius: 12,
      backgroundColor: 'rgba(240, 253, 244, 0.5)',
      borderWidth: 1,
      borderColor: '#DCFCE7',
      paddingTop: 16,
      paddingHorizontal: 16,
      paddingBottom: 14,
      marginBottom: margin.lg,
    },
    warehouseRow: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: 12,
    },
    warehouseIconWrap: {
      width: 36,
      height: 36,
      borderRadius: 8,
      backgroundColor: '#DCFCE7',
      alignItems: 'center',
      justifyContent: 'center',
    },
    warehouseMid: { flex: 1, minWidth: 0 },
    warehouseTitle: {
      fontSize: 16,
      lineHeight: 24,
      fontWeight: typography.fontWeight.bold,
      color: colors['app-orders-card-title'] || '#0F172A',
    },
    warehouseSub: {
      marginTop: 2,
      fontSize: 14,
      lineHeight: 20,
      fontWeight: typography.fontWeight.normal,
      color: '#475569',
    },
    metaRow: {
      marginTop: 10,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 14,
      flexWrap: 'wrap',
    },
    metaItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
    metaText: {
      fontSize: 12,
      lineHeight: 16,
      fontWeight: typography.fontWeight.medium,
      color: colors['app-orders-card-title'] || '#0F172A',
    },
    directionsBtn: { alignSelf: 'flex-start', paddingTop: 2 },
    directionsText: {
      fontSize: 12,
      lineHeight: 16,
      fontWeight: typography.fontWeight.bold,
      textTransform: 'uppercase',
      color: colors['app-primary-dark'] || '#00012B',
    },

    // Section wrap
    sectionWrap: {
      gap: margin.lg,
    },

    // Item card content padding
    itemCardContent: {
      paddingHorizontal: 16,
      paddingVertical: 16,
    },

    // Item row
    itemRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
    itemImageWrap: {
      width: 64,
      height: 64,
      borderRadius: 12,
      overflow: 'hidden',
      backgroundColor: colors['app-orders-more-tile-bg'] || '#F1F5F9',
    },
    itemImage: { width: '100%', height: '100%' },
    itemContent: { flex: 1, minWidth: 0 },

    itemTitle: {
      fontSize: 14,
      lineHeight: 17.5,
      fontWeight: typography.fontWeight.bold,
      color: colors['app-orders-card-title'] || '#0F172A',
    },
    itemSub: {
      marginTop: 4,
      fontSize: 12,
      lineHeight: 16,
      fontWeight: typography.fontWeight.normal,
      color: colors['app-orders-card-label'] || '#64748B',
    },
    itemBottomRow: {
      marginTop: 8,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 12,
    },
    itemQty: {
      fontSize: 14,
      lineHeight: 20,
      fontWeight: typography.fontWeight.bold,
      color: colors['app-orders-card-title'] || '#0F172A',
    },
    itemPrice: {
      fontSize: 12,
      lineHeight: 16,
      fontWeight: typography.fontWeight.medium,
      color: colors?.['app-icon-muted'] || '#94A3B8',
      textAlign: 'right',
    },

    // Separator
    separatorRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      marginTop: 4,
      marginBottom: 4,
    },
    separatorText: {
      fontSize: 16,
      lineHeight: 24,
      fontWeight: typography.fontWeight.bold,
      letterSpacing: -0.4,
      textTransform: 'uppercase',
      color: colors['app-orders-card-title'] || '#0F172A',
    },

    bottomSpacer: { height: 20 },

    // Sticky bar
    stickyBar: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      paddingHorizontal: padding.xl,
      paddingTop: padding.md,
      paddingBottom: padding.lg,
      backgroundColor: colors['app-bg-paper'] || '#FFFFFF',
      borderTopWidth: 1,
      borderTopColor: colors['app-orders-card-divider'] || '#E2E8F0',
    },
    trackBtn: {
      flex: 3,
      height: 48,
      borderRadius: 8,
      backgroundColor: colors['app-primary-dark'] || '#00012B',
      alignItems: 'center',
      justifyContent: 'center',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 2,
      elevation: 1,
    },
    trackBtnText: {
      fontSize: 14,
      lineHeight: 20,
      fontWeight: typography.fontWeight.bold,
      color: '#FFFFFF',
      textAlign: 'center',
    },
    chatBtn: {
      flex: 1,
      height: 48,
      borderRadius: 8,
      backgroundColor: colors['app-bg-paper'] || '#FFFFFF',
      borderWidth: 1,
      borderColor: colors['app-orders-card-divider'] || '#E2E8F0',
      alignItems: 'center',
      justifyContent: 'center',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 2,
      elevation: 1,
    },
  });
