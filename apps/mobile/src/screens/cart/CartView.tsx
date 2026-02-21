import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  PixelRatio,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme, useResponsive } from '@glen-raven/ui/themes';
import CartItemRow from './CartItemRow';
import type { CartItemType } from './mockCartData';
import { getLineTotal } from './mockCartData';
import { MOCK_CART_ITEMS } from './mockCartData';

function rs(value: number, scale: number): number {
  return PixelRatio.roundToNearestPixel(value * scale);
}

function computeSubtotal(items: CartItemType[]): string {
  let sum = 0;
  for (const item of items) {
    const p = parseFloat(item.pricePerUnit.replace(/[^0-9.]/g, '')) || 0;
    sum += p * item.quantity;
  }
  return `$${sum.toFixed(2)}`;
}

export default function CartView() {
  const { colors, responsive } = useTheme();
  const { isTablet } = useResponsive();
  const scale = responsive?.scaleFactor ?? 1;
  const [items, setItems] = useState<CartItemType[]>(MOCK_CART_ITEMS);
  const dynamicStyles = makeStyles(colors, scale, isTablet);

  const updateQuantity = useCallback((itemId: string, newQty: number) => {
    setItems(prev =>
      prev.map(it =>
        it.id === itemId ? { ...it, quantity: Math.max(1, newQty) } : it
      )
    );
  }, []);

  const removeItem = useCallback((itemId: string) => {
    setItems(prev => prev.filter(it => it.id !== itemId));
  }, []);

  const subtotal = computeSubtotal(items);
  const isEmpty = items.length === 0;

  if (isEmpty) {
    return (
      <SafeAreaView style={[dynamicStyles.safeArea]} edges={['top']}>
        <View style={dynamicStyles.header}>
          <Text style={dynamicStyles.headerTitle}>Cart</Text>
        </View>
        <View style={dynamicStyles.emptyWrap}>
          <Text style={dynamicStyles.emptyTitle}>Your cart is empty</Text>
          <Text style={dynamicStyles.emptySub}>
            Add items from Shop or Product details to see them here.
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={dynamicStyles.safeArea} edges={['top']}>
      <View style={dynamicStyles.header}>
        <Text style={dynamicStyles.headerTitle}>Cart</Text>
        <Text style={dynamicStyles.itemCount}>
          {items.length} item{items.length !== 1 ? 's' : ''}
        </Text>
      </View>

      <ScrollView
        style={dynamicStyles.scroll}
        contentContainerStyle={dynamicStyles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {items.map(item => (
          <CartItemRow
            key={item.id}
            item={item}
            onQuantityChange={updateQuantity}
            onRemove={removeItem}
          />
        ))}

        <View style={dynamicStyles.subtotalCard}>
          <View style={dynamicStyles.subtotalRow}>
            <Text style={dynamicStyles.subtotalLabel}>Subtotal</Text>
            <Text style={dynamicStyles.subtotalValue}>{subtotal}</Text>
          </View>
          <Text style={dynamicStyles.subtotalNote}>
            Shipping and taxes calculated at checkout.
          </Text>
        </View>

        <TouchableOpacity
          style={dynamicStyles.checkoutBtn}
          activeOpacity={0.85}
          onPress={() => {}}
        >
          <Text style={dynamicStyles.checkoutBtnText}>Proceed to Checkout</Text>
        </TouchableOpacity>

        <View style={{ height: rs(100, scale) }} />
      </ScrollView>
    </SafeAreaView>
  );
}

function makeStyles(
  colors: Record<string, string>,
  scale: number,
  isTablet?: boolean
) {
  const horizontalPadding = isTablet ? rs(24, scale) : rs(20, scale);
  const titleSize = isTablet ? rs(22, scale) : rs(20, scale);

  return StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: colors['app-bg'] ?? '#F8FAFC',
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: horizontalPadding,
      paddingTop: rs(16, scale),
      paddingBottom: rs(12, scale),
      borderBottomWidth: 1,
      borderBottomColor: colors['app-orders-card-divider'] ?? '#E2E8F0',
      backgroundColor: colors['app-bg-paper'] ?? '#FFFFFF',
    },
    headerTitle: {
      fontSize: titleSize,
      fontWeight: '700',
      color: colors['app-text-primary'] ?? '#0F172A',
    },
    itemCount: {
      fontSize: rs(14, scale),
      fontWeight: '500',
      color: colors['app-orders-card-label'] ?? '#64748B',
    },
    scroll: {
      flex: 1,
    },
    scrollContent: {
      paddingHorizontal: horizontalPadding,
      paddingTop: rs(16, scale),
    },
    subtotalCard: {
      backgroundColor: colors['app-bg-paper'] ?? '#FFFFFF',
      borderRadius: rs(12, scale),
      borderWidth: 1,
      borderColor: colors['app-orders-card-divider'] ?? '#E2E8F0',
      padding: rs(16, scale),
      marginTop: rs(8, scale),
    },
    subtotalRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    subtotalLabel: {
      fontSize: rs(16, scale),
      fontWeight: '600',
      color: colors['app-text-primary'] ?? '#0F172A',
    },
    subtotalValue: {
      fontSize: rs(18, scale),
      fontWeight: '700',
      color: colors['app-text-primary'] ?? '#0F172A',
    },
    subtotalNote: {
      fontSize: rs(12, scale),
      color: colors['app-orders-card-label'] ?? '#64748B',
      marginTop: rs(6, scale),
    },
    checkoutBtn: {
      backgroundColor: colors['app-button-primary-dark'] ?? '#1e3a5f',
      height: rs(48, scale),
      borderRadius: rs(12, scale),
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: rs(16, scale),
    },
    checkoutBtnText: {
      fontSize: rs(16, scale),
      fontWeight: '700',
      color: colors['app-bg'] ?? '#FFFFFF',
    },
    emptyWrap: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: horizontalPadding,
    },
    emptyTitle: {
      fontSize: titleSize,
      fontWeight: '600',
      color: colors['app-text-primary'] ?? '#0F172A',
      marginBottom: rs(8, scale),
    },
    emptySub: {
      fontSize: rs(15, scale),
      color: colors['app-orders-card-label'] ?? '#64748B',
      textAlign: 'center',
    },
  });
}
