import React, { useState } from 'react';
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
import FontAwesome from '@expo/vector-icons/FontAwesome';

import { Header } from '@/src/components/ui/Header';
import { Button } from '@/src/components/ui/Button';
import {
  borderRadius,
  margin,
  padding as paddingTokens,
  typography,
} from '@glen-raven/ui';
import { useTheme } from '@glen-raven/ui/themes';

export type PaymentCard = {
  id: string;
  brand: 'visa' | 'mastercard';
  last4: string;
  expires: string;
  isDefault?: boolean;
};

const MOCK_CARDS: PaymentCard[] = [
  { id: '1', brand: 'visa', last4: '4242', expires: '12/26', isDefault: true },
  {
    id: '2',
    brand: 'mastercard',
    last4: '8899',
    expires: '05/25',
    isDefault: false,
  },
];

type TabId = 'cards' | 'bank';

interface Props {
  onBack: () => void;
  onEditCard?: (card: PaymentCard) => void;
  onRemoveCard?: (card: PaymentCard) => void;
  onAddNewCard?: () => void;
}

export default function PaymentMethodsView({
  onBack,
  onEditCard,
  onRemoveCard,
  onAddNewCard,
}: Props) {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const dynamicStyles = styles(colors);

  const [activeTab, setActiveTab] = useState<TabId>('cards');
  const [cards, setCards] = useState<PaymentCard[]>(MOCK_CARDS);

  const primaryDark = colors['app-button-primary-dark'] ?? '#001A4D';
  const accentBlue = '#01176A';

  const handleRemove = (card: PaymentCard) => {
    if (onRemoveCard) {
      onRemoveCard(card);
      return;
    }
    setCards(prev => prev.filter(c => c.id !== card.id));
  };

  const handleEdit = (card: PaymentCard) => {
    onEditCard?.(card);
  };

  return (
    <SafeAreaView
      style={dynamicStyles.safeArea}
      edges={['top', 'left', 'right']}
    >
      <Header title="Payment Methods" onBack={onBack} />

      {/* Tabs */}
      <View style={dynamicStyles.tabRow}>
        <Pressable
          onPress={() => setActiveTab('cards')}
          style={dynamicStyles.tab}
        >
          <Text
            style={[
              dynamicStyles.tabText,
              activeTab === 'cards' && dynamicStyles.tabTextActive,
            ]}
          >
            Cards
          </Text>
          {activeTab === 'cards' && (
            <View
              style={[
                dynamicStyles.tabIndicator,
                { backgroundColor: accentBlue },
              ]}
            />
          )}
        </Pressable>
        <Pressable
          onPress={() => setActiveTab('bank')}
          style={dynamicStyles.tab}
        >
          <Text
            style={[
              dynamicStyles.tabText,
              activeTab === 'bank' && dynamicStyles.tabTextActive,
            ]}
          >
            Bank Accounts
          </Text>
          {activeTab === 'bank' && (
            <View
              style={[
                dynamicStyles.tabIndicator,
                { backgroundColor: accentBlue },
              ]}
            />
          )}
        </Pressable>
      </View>

      <ScrollView
        style={dynamicStyles.scroll}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          dynamicStyles.content,
          { paddingBottom: insets.bottom + paddingTokens.xl + 80 },
        ]}
      >
        {activeTab === 'cards' && (
          <>
            {cards.map(card => (
              <View key={card.id} style={dynamicStyles.cardBox}>
                <View style={dynamicStyles.cardMain}>
                  <View style={dynamicStyles.cardTopRow}>
                    <View style={dynamicStyles.cardLeft}>
                      <View style={dynamicStyles.cardLogo}>
                        <Text style={dynamicStyles.cardLogoText}>
                          {card.brand === 'visa' ? 'VISA' : 'MC'}
                        </Text>
                      </View>
                      <View style={dynamicStyles.cardDetails}>
                        <View style={dynamicStyles.cardNumberRow}>
                          <Text style={dynamicStyles.cardNumber}>
                            •••• {card.last4}
                          </Text>
                          {card.isDefault && (
                            <View
                              style={[
                                dynamicStyles.defaultPill,
                                { backgroundColor: `${accentBlue}20` },
                              ]}
                            >
                              <Text
                                style={[
                                  dynamicStyles.defaultPillText,
                                  { color: accentBlue },
                                ]}
                              >
                                DEFAULT
                              </Text>
                            </View>
                          )}
                        </View>
                        <Text style={dynamicStyles.expires}>
                          Expires {card.expires}
                        </Text>
                      </View>
                    </View>
                    <View style={dynamicStyles.cardRight}>
                      {card.isDefault ? (
                        <View style={dynamicStyles.statusDot} />
                      ) : (
                        <FontAwesome
                          name="chevron-right"
                          size={14}
                          color={colors['app-text-muted'] ?? '#616F89'}
                        />
                      )}
                    </View>
                  </View>
                </View>
                <View style={dynamicStyles.cardActions}>
                  <Pressable
                    onPress={() => handleEdit(card)}
                    style={({ pressed }) => [
                      dynamicStyles.actionBtn,
                      pressed && dynamicStyles.pressed,
                    ]}
                  >
                    <FontAwesome name="pencil" size={14} color="#01176A" />
                    <Text style={dynamicStyles.actionBtnText}>Edit</Text>
                  </Pressable>
                  <Pressable
                    onPress={() => handleRemove(card)}
                    style={({ pressed }) => [
                      dynamicStyles.actionBtn,
                      pressed && dynamicStyles.pressed,
                    ]}
                  >
                    <FontAwesome name="trash-o" size={14} color="#EF4444" />
                    <Text
                      style={[
                        dynamicStyles.actionBtnText,
                        dynamicStyles.removeText,
                      ]}
                    >
                      Remove
                    </Text>
                  </Pressable>
                </View>
              </View>
            ))}

            <View style={dynamicStyles.securityRow}>
              <FontAwesome name="lock" size={16} color="#616F89" />
              <Text style={dynamicStyles.securityText}>
                Your payment details are encrypted and secure.
              </Text>
            </View>
          </>
        )}

        {activeTab === 'bank' && (
          <View style={dynamicStyles.emptyState}>
            <FontAwesome
              name="university"
              size={40}
              color={colors['app-text-muted'] ?? '#616F89'}
            />
            <Text style={dynamicStyles.emptyTitle}>No bank accounts</Text>
            <Text style={dynamicStyles.emptySubtext}>
              Add a bank account to pay directly from your account.
            </Text>
          </View>
        )}
      </ScrollView>

      {/* Add New Card button - show for Cards tab */}
      {activeTab === 'cards' && (
        <View
          style={[
            dynamicStyles.footerBtnWrap,
            { paddingBottom: insets.bottom + paddingTokens['2xl'] },
          ]}
        >
          <Button
            title="Add New Card"
            onPress={onAddNewCard}
            variant="primarySolid"
            size="large"
            fullWidth
            containerStyle={dynamicStyles.button}
          />
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = (colors: Record<string, string>) =>
  StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: colors['app-bg'],
    },
    tabRow: {
      flexDirection: 'row',
      paddingHorizontal: paddingTokens.xl,
      paddingTop: margin.sm,
      paddingBottom: 0,
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: colors['app-divider'] ?? '#E2E4E8',
    },
    tab: {
      flex: 1,
      paddingVertical: margin.md,
      alignItems: 'center',
      justifyContent: 'center',
    },
    tabText: {
      fontSize: typography.fontSize.base,
      fontWeight: typography.fontWeight.medium,
      color: '#616F89',
    },
    tabTextActive: {
      color: '#01176A',
      fontWeight: typography.fontWeight.semibold,
    },
    tabIndicator: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      height: 3,
      borderRadius: 2,
    },
    scroll: { flex: 1 },
    content: {
      paddingHorizontal: paddingTokens.xl,
      paddingTop: margin.lg,
    },
    cardBox: {
      marginBottom: margin.md,
      borderRadius: borderRadius.xl,
      overflow: 'hidden',
      ...Platform.select({
        ios: {
          shadowColor: colors.foreground,
          shadowOffset: { width: 0, height: 1 },
          shadowOpacity: 0.06,
          shadowRadius: 4,
          backgroundColor: colors['app-bg'] ?? '#FFFFFF', // Restored for shadow
        },
        android: { elevation: 2, backgroundColor: colors['app-bg'] ?? '#FFFFFF' },
      }),
    },
    cardMain: {
      backgroundColor: '#FFFFFF',
      padding: paddingTokens.xl,
      borderBottomColor:'#F9FAFA',
      borderBottomWidth:1,
    },
    cardTopRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    cardLeft: {
      flexDirection: 'row',
      alignItems: 'center',
      flex: 1,
      minWidth: 0,
    },
    cardLogo: {
      width: 44,
      height: 28,
      borderRadius: 4,
      backgroundColor: colors['app-divider'] ?? '#E2E4E8',
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: margin.md,
    },
    cardLogoText: {
      fontSize: 10,
      fontWeight: typography.fontWeight.bold,
      color: colors['app-text-primary'] ?? '#111318',
    },
    cardDetails: { flex: 1, minWidth: 0 },
    cardNumberRow: {
      flexDirection: 'row',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: 8,
    },
    cardNumber: {
      fontSize: typography.fontSize.base,
      fontWeight: typography.fontWeight.semibold,
      color: colors['app-text-primary'] ?? colors['app-login-title'],
    },
    defaultPill: {
      paddingHorizontal: 8,
      paddingVertical: 2,
      borderRadius: 4,
    },
    defaultPillText: {
      fontSize: 10,
      fontWeight: typography.fontWeight.semibold,
    },
    expires: {
      fontSize: typography.fontSize.xs,
      fontWeight: typography.fontWeight.normal,
      color: colors['app-text-muted'] ?? colors['app-login-subtitle'],
      marginTop: 4,
    },
    cardRight: {
      marginLeft: margin.sm,
    },
    statusDot: {
      width: 10,
      height: 10,
      borderRadius: 5,
      backgroundColor: '#22C55E',
    },
    cardActions: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'flex-end',
      paddingVertical: paddingTokens.md,
      paddingHorizontal: paddingTokens.md,
      backgroundColor: '#F9FAFB80',
      gap: margin.lg,
    },
    actionBtn: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
    },
    actionBtnText: {
      fontSize: typography.fontSize.sm,
      fontWeight: typography.fontWeight.medium,
      color: '#01176A',
    },
    removeText: {
      color: '#EF4444',
    },
    pressed: { opacity: 0.85 },
    securityRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      marginTop: margin.lg,
    },
    securityText: {
      fontSize: typography.fontSize.base,
      fontWeight: typography.fontWeight.medium,
      color: '#616F89',
      textAlign: 'center',
    },
    emptyState: {
      alignItems: 'center',
      paddingVertical: margin.xl * 2,
    },
    emptyTitle: {
      fontSize: typography.fontSize.lg,
      fontWeight: typography.fontWeight.semibold,
      color: colors['app-text-primary'] ?? colors['app-login-title'],
      marginTop: margin.md,
    },
    emptySubtext: {
      fontSize: typography.fontSize.sm,
      color: colors['app-text-muted'] ?? colors['app-login-subtitle'],
      marginTop: margin.xs,
      textAlign: 'center',
    },
    footerBtnWrap: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      paddingHorizontal: paddingTokens.xl,
      paddingTop: margin.md,
      backgroundColor: colors['app-bg'],
    },
    addCardBtn: {
      paddingVertical: paddingTokens.lg,
      paddingHorizontal: paddingTokens.xl,
      borderRadius: borderRadius.xl,
      alignItems: 'center',
      justifyContent: 'center',
    },
    addCardBtnText: {
      fontSize: typography.fontSize.base,
      fontWeight: typography.fontWeight.semibold,
      color: '#FFFFFF',
    },
    button: {
      borderRadius: 12,
    },
  });
