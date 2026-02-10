import React, { useMemo, useState } from 'react';
import { useAuthStore } from '@glen-raven/shared';
import {
  Image,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import {
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

import { ArrowForwardIcon } from '@/assets/icons';
import { Header } from '@/src/components/ui/Header';
import { Button } from '@/src/components/ui/Button';

import {
  borderRadius,
  margin,
  padding as paddingTokens,
  typography,
} from '@glen-raven/ui';
import { useTheme } from '@glen-raven/ui/themes';

import type { QuickOrderProduct, QuickOrderRow } from './index';

type Props = {
  title: string;

  rows: QuickOrderRow[];
  onBack: () => void;

  onAddRow: () => void;
  onChangeRow: (id: string, field: 'itemNo' | 'qty', value: string) => void;

  rowMatches: Record<string, QuickOrderProduct | null>;

  onAddToList: () => void;
  onAddToCart: () => void;
};

function ProductMatchCard({
  product,
  styles,
}: {
  product: QuickOrderProduct;
  styles: ReturnType<typeof makeStyles>;
}) {
  return (
    <View style={styles.matchCard}>
      <View style={styles.matchRow}>
        <View style={styles.matchImageWrap}>
          <Image source={{ uri: product.imageUrl }} style={styles.matchImage} />
        </View>

        <View style={styles.matchTextCol}>
          <Text
            style={styles.matchItemNoText}
          >{`Item #${product.itemNo}`}</Text>
          <Text style={styles.matchTitleText} numberOfLines={2}>
            {product.title}
          </Text>

          <View style={{ flex: 1 }} />

          <Text style={styles.matchAvailText}>{product.availabilityLabel}</Text>
        </View>
      </View>
    </View>
  );
}

export default function QuickOrderView({
  title,
  rows,
  onBack,
  onAddRow,
  onChangeRow,
  rowMatches,
  onAddToList,
  onAddToCart,
}: Props) {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const { isGuest } = useAuthStore();
  const styles = useMemo(() => makeStyles(colors), [colors]);

  const [open, setOpen] = useState(true);

  const bottomPad = insets.bottom + 120;

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <View style={styles.screen}>
        <Header title={title} onBack={onBack} />

        <ScrollView
          contentContainerStyle={[styles.content, { paddingBottom: bottomPad }]}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.collapseCard}>
            <Pressable
              onPress={() => setOpen(p => !p)}
              style={({ pressed }) => [
                styles.collapseHeader,
                pressed && styles.pressed,
              ]}
            >
              <Text style={styles.collapseTitle}>
                Saving you time so you can get the job done!
              </Text>

              <View
                style={[
                  styles.arrowWrap,
                  { transform: [{ rotate: open ? '-90deg' : '90deg' }] },
                ]}
              >
                <ArrowForwardIcon width={18} height={18} />
              </View>
            </Pressable>

            {open ? (
              <Text style={styles.collapseBody}>
                Quick Order allows you to add multiple items to your cart or
                requisition list quickly. Simply enter the item number and
                quantity for each product you need, then use the buttons below
                to proceed.
              </Text>
            ) : null}
          </View>

          <View style={styles.itemListsRow}>
            <Text style={styles.itemListsTitle}>Item Lists</Text>

            <Pressable
              onPress={onAddRow}
              style={({ pressed }) => pressed && styles.pressed}
              hitSlop={10}
            >
              <Text style={styles.addItemText}>Add Item +</Text>
            </Pressable>
          </View>

          <View style={styles.rowsWrap}>
            {rows.map((r, idx) => {
              const sn = idx + 1;
              const matched = rowMatches?.[r.id] ?? null;

              return (
                <View key={r.id} style={styles.rowCardWrap}>
                  <View style={styles.rowCard}>
                    <Text style={styles.serialText}>{sn}.</Text>

                    <View style={[styles.fieldCol, styles.itemCol]}>
                      <Text style={styles.fieldLabel}>Item #</Text>
                      <TextInput
                        value={r.itemNo}
                        onChangeText={v => onChangeRow(r.id, 'itemNo', v)}
                        placeholder="Enter Item #"
                        placeholderTextColor={colors['app-text-muted']}
                        style={styles.input}
                        keyboardType="number-pad"
                        returnKeyType="next"
                        maxLength={6}
                      />
                    </View>

                    <View style={[styles.fieldCol, styles.qtyCol]}>
                      <Text style={styles.fieldLabel}>Quantity</Text>
                      <TextInput
                        value={r.qty}
                        onChangeText={v => onChangeRow(r.id, 'qty', v)}
                        placeholder="Qty."
                        placeholderTextColor={colors['app-text-muted']}
                        style={styles.input}
                        keyboardType="number-pad"
                        returnKeyType="done"
                        maxLength={3}
                      />
                    </View>
                  </View>

                  {matched ? (
                    <ProductMatchCard product={matched} styles={styles} />
                  ) : null}
                </View>
              );
            })}
          </View>
        </ScrollView>

        <View
          style={[
            styles.bottomBar,
            { paddingBottom: insets.bottom + paddingTokens.md },
          ]}
        >
          <View style={styles.bottomButtonsRow}>
            <Button
              title="Add to List"
              onPress={onAddToList}
              variant="secondary"
              size="medium"
              containerStyle={styles.halfButton}
              textStyle={styles.buttonText}
            />

            <Button
              title={isGuest ? 'Login for Price' : 'Add to Cart'}
              onPress={onAddToCart}
              variant="primary"
              size="medium"
              containerStyle={styles.halfButton}
              textStyle={styles.buttonText}
            />
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const makeStyles = (colors: any) =>
  StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: colors['app-bg'] },
    screen: { flex: 1, backgroundColor: colors['app-bg'] },

    content: {
      paddingHorizontal: paddingTokens.xl,
      paddingTop: margin.lg,
    },

    pressed: { opacity: 0.85 },

    collapseCard: {
      width: '100%',
      borderRadius: borderRadius.md,
      backgroundColor: colors['app-bg-paper'],
      padding: paddingTokens.lg,
      ...Platform.select({
        ios: {
          shadowColor: colors.foreground,
          shadowOffset: { width: 0, height: 1 },
          shadowOpacity: 0.05,
          shadowRadius: 2,
        },
        android: { elevation: 1 },
      }),
    },

    collapseHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      columnGap: 12,
    },

    collapseTitle: {
      flex: 1,
      fontSize: typography.fontSize.base,
      fontWeight: typography.fontWeight.semibold,
      color: colors['app-text-primary'],
    },

    arrowWrap: {
      width: 24,
      height: 24,
      alignItems: 'center',
      justifyContent: 'center',
    },

    collapseBody: {
      marginTop: margin.sm,
      fontSize: typography.fontSize.sm,
      fontWeight: typography.fontWeight.normal,
      color: colors['app-text-muted'],
      lineHeight: 21,
    },

    itemListsRow: {
      marginTop: margin.xl,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },

    itemListsTitle: {
      fontSize: typography.fontSize.base,
      fontWeight: typography.fontWeight.medium,
      color: colors['app-text-primary'],
    },

    addItemText: {
      fontSize: typography.fontSize.sm,
      fontWeight: typography.fontWeight.medium,
      color: colors['app-primary'],
    },

    rowsWrap: {
      marginTop: margin.md,
      rowGap: margin.md,
    },

    rowCardWrap: { rowGap: margin.sm },

    rowCard: {
      width: '100%',
      padding: paddingTokens.lg,
      borderRadius: borderRadius.lg,
      backgroundColor: colors['app-bg-paper'],
      flexDirection: 'row',
      alignItems: 'flex-start',

      ...Platform.select({
        ios: {
          shadowColor: colors.foreground,
          shadowOffset: { width: 0, height: 1 },
          shadowOpacity: 0.05,
          shadowRadius: 2,
        },
        android: { elevation: 2 },
      }),
    },

    serialText: {
      width: 26,
      marginRight: margin.sm,
      marginTop: 12,
      fontSize: typography.fontSize.sm,
      fontWeight: typography.fontWeight.medium,
      color: colors['app-text-muted'],
    },

    fieldCol: { minWidth: 0 },

    itemCol: {
      flex: 1,
      minWidth: 0,
      marginRight: margin.md,
    },

    qtyCol: { width: 110 },

    fieldLabel: {
      fontSize: typography.fontSize.sm,
      fontWeight: typography.fontWeight.medium,
      color: colors['app-text-primary'],
      marginBottom: margin.sm,
    },

    input: {
      height: 46,
      width: '100%',
      borderRadius: borderRadius.md,
      borderWidth: 1,
      borderColor: colors['app-border-subtle'],
      backgroundColor: colors['app-bg-paper'],
      paddingHorizontal: paddingTokens.md,
      fontSize: typography.fontSize.base,
      fontWeight: typography.fontWeight.normal,
      color: colors['app-text-primary'],
    },

    matchCard: {
      width: '100%',
      padding: paddingTokens.lg,
      borderRadius: borderRadius.lg,
      backgroundColor: colors['app-bg-paper'],
      ...Platform.select({
        ios: {
          shadowColor: colors.foreground,
          shadowOffset: { width: 0, height: 1 },
          shadowOpacity: 0.05,
          shadowRadius: 2,
        },
        android: { elevation: 2 },
      }),
    },

    matchRow: {
      flexDirection: 'row',
      alignItems: 'center',
      columnGap: 12,
    },

    matchImageWrap: {
      width: 81,
      height: 81,
      borderRadius: borderRadius.md,
      backgroundColor: colors['app-border-subtle'],
      overflow: 'hidden',
      ...Platform.select({
        ios: {
          shadowColor: colors.foreground,
          shadowOffset: { width: 0, height: 0 },
          shadowOpacity: 0.08,
          shadowRadius: 4,
        },
        android: { elevation: 2 },
      }),
    },

    matchImage: {
      width: '100%',
      height: '100%',
    },

    matchTextCol: {
      flex: 1,
      minWidth: 0,
      height: 81,
    },

    matchItemNoText: {
      fontSize: typography.fontSize.xs,
      fontWeight: typography.fontWeight.medium,
      color: colors['app-text-primary'],
    },

    matchTitleText: {
      marginTop: margin.xs,
      fontSize: typography.fontSize.base,
      fontWeight: typography.fontWeight.medium,
      color: colors['app-text-primary'],
    },

    matchAvailText: {
      fontSize: typography.fontSize.sm,
      fontWeight: typography.fontWeight.medium,
      color: colors['app-success-text'] || colors['app-success'] || '#00C40A',
    },

    bottomBar: {
      backgroundColor: colors['app-bg-paper'],
      borderTopWidth: 1,
      borderTopColor: colors['app-divider'] || colors['app-border-subtle'],
      paddingHorizontal: paddingTokens.xl,
      paddingTop: paddingTokens.md,
    },

    bottomButtonsRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      columnGap: 12,
    },

    halfButton: {
      flex: 1,
      minWidth: 0,
    },

    buttonText: {
      fontSize: typography.fontSize.sm,
      fontWeight: typography.fontWeight.semibold,
      includeFontPadding: false,
    },
  });
