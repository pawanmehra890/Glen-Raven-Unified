import { useState } from 'react';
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
  cardNumber: string;
  cardholderName: string;
  last4: string;
  expires: string;
  isDefault?: boolean;
};

export type BankAccount = {
  id: string;
  bankName: string;
  last4: string;
  verified: boolean;
};

const MOCK_CARDS: PaymentCard[] = [
  {
    id: '1',
    brand: 'visa',
    cardNumber: '4242424242424242',
    cardholderName: 'John Doe',
    last4: '4242',
    expires: '12/26',
    isDefault: true,
  },
  {
    id: '2',
    brand: 'mastercard',
    cardNumber: '5555555555554444',
    cardholderName: 'Jane Smith',
    last4: '4444',
    expires: '05/25',
    isDefault: false,
  },
];

const MOCK_BANK_ACCOUNTS: BankAccount[] = [
  { id: '1', bankName: 'Chase Bank', last4: '1234', verified: true },
  { id: '2', bankName: 'Wells Fargo', last4: '5678', verified: true },
  { id: '3', bankName: 'Bank of America', last4: '9012', verified: true },
];

type TabId = 'cards' | 'bank';

interface Props {
  onBack: () => void;
  onEditCard?: (card: PaymentCard) => void;
  onRemoveCard?: (card: PaymentCard) => void;
  onAddNewCard?: () => void;
  onEditBankAccount?: (account: BankAccount) => void;
  onRemoveBankAccount?: (account: BankAccount) => void;
  onAddNewAccount?: () => void;
  cards?: PaymentCard[];
  bankAccounts?: BankAccount[];
}

export default function PaymentMethodsView({
  onBack,
  onEditCard,
  onRemoveCard,
  onAddNewCard,
  onEditBankAccount,
  onRemoveBankAccount,
  onAddNewAccount,
  cards: cardsProp,
  bankAccounts: bankAccountsProp,
}: Props) {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const dynamicStyles = styles(colors);

  const [activeTab, setActiveTab] = useState<TabId>('cards');
  const [cardsLocal, setCardsLocal] = useState<PaymentCard[]>(MOCK_CARDS);
  const [bankAccountsLocal, setBankAccountsLocal] =
    useState<BankAccount[]>(MOCK_BANK_ACCOUNTS);

  // Use prop values if provided, otherwise use local state
  const cards = cardsProp ?? cardsLocal;
  const bankAccounts = bankAccountsProp ?? bankAccountsLocal;

  const accentBlue = '#01176A';

  const handleRemove = (card: PaymentCard) => {
    if (onRemoveCard) {
      onRemoveCard(card);
      return;
    }
    setCardsLocal(prev => prev.filter(c => c.id !== card.id));
  };

  const handleEdit = (card: PaymentCard) => {
    onEditCard?.(card);
  };

  const handleRemoveBank = (account: BankAccount) => {
    if (onRemoveBankAccount) {
      onRemoveBankAccount(account);
      return;
    }
    setBankAccountsLocal(prev => prev.filter(a => a.id !== account.id));
  };

  const handleEditBank = (account: BankAccount) => {
    onEditBankAccount?.(account);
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
        {/* <Pressable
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
        </Pressable> */}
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
          <>
            {bankAccounts.map(account => (
              <View key={account.id} style={dynamicStyles.cardBox}>
                <View style={dynamicStyles.bankCardMain}>
                  <View style={dynamicStyles.bankIconWrap}>
                    <FontAwesome name="university" size={22} color="#FFFFFF" />
                  </View>
                  <View style={dynamicStyles.bankCardDetails}>
                    <View style={dynamicStyles.bankCardTopRow}>
                      <Text style={dynamicStyles.bankName} numberOfLines={1}>
                        {account.bankName}
                      </Text>
                      {account.verified && (
                        <View style={dynamicStyles.verifiedBadge}>
                          <View style={dynamicStyles.verifiedDot} />
                          <Text style={dynamicStyles.verifiedText}>
                            VERIFIED
                          </Text>
                        </View>
                      )}
                    </View>
                    <Text style={dynamicStyles.bankLast4}>
                      •••• {account.last4}
                    </Text>
                  </View>
                </View>
                <View style={dynamicStyles.bankCardActions}>
                  <Pressable
                    onPress={() => handleEditBank(account)}
                    style={({ pressed }) => [
                      dynamicStyles.bankActionBtn,
                      pressed && dynamicStyles.pressed,
                    ]}
                  >
                    <Text style={dynamicStyles.editDetailsText}>
                      Edit Details
                    </Text>
                  </Pressable>
                  <Pressable
                    onPress={() => handleRemoveBank(account)}
                    style={({ pressed }) => [
                      dynamicStyles.bankActionBtn,
                      pressed && dynamicStyles.pressed,
                    ]}
                  >
                    <Text style={dynamicStyles.removeBankText}>Remove</Text>
                  </Pressable>
                </View>
              </View>
            ))}

            <View style={dynamicStyles.bankSecurityBanner}>
              <FontAwesome name="shield" size={20} color={'#135BECCC'} />
              <Text style={dynamicStyles.bankSecurityText}>
                Your account information is encrypted and protected. Verified
                badges indicate successful connection via secure bank
                authentication.
              </Text>
            </View>
          </>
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
            onPress={() => onAddNewCard?.()}
            variant="primarySolid"
            size="large"
            fullWidth
            containerStyle={dynamicStyles.button}
          />
        </View>
      )}

      {/* Add New Account button - show for Bank Accounts tab */}
      {activeTab === 'bank' && (
        <View
          style={[
            dynamicStyles.footerBtnWrap,
            { paddingBottom: insets.bottom + paddingTokens['2xl'] },
          ]}
        >
          <Button
            title="Add New Account"
            onPress={() => onAddNewAccount?.()}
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
        android: {
          elevation: 2,
          backgroundColor: colors['app-bg'] ?? '#FFFFFF',
        },
      }),
    },
    cardMain: {
      backgroundColor: '#FFFFFF',
      padding: paddingTokens.xl,
      borderBottomColor: '#F9FAFA',
      borderBottomWidth: 1,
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
      borderRadius: borderRadius.xl,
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
    bankCardMain: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: paddingTokens.xl,
      backgroundColor: '#FFFFFF',
      borderBottomColor: '#F9FAFA',
      borderBottomWidth: 1,
    },
    bankIconWrap: {
      width: 48,
      height: 48,
      borderRadius: borderRadius.xl,
      backgroundColor: '#111318',
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: margin.md,
    },
    bankCardDetails: {
      flex: 1,
      minWidth: 0,
    },
    bankCardTopRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: margin.sm,
      marginBottom: 4,
    },
    bankName: {
      fontSize: typography.fontSize.base,
      fontWeight: typography.fontWeight.semibold,
      color: colors['app-text-primary'] ?? '#111318',
      flex: 1,
    },
    verifiedBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: '#F0FDF4',
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 12,
      gap: 6,
    },
    verifiedDot: {
      width: 6,
      height: 6,
      borderRadius: 3,
      backgroundColor: '#15803D',
    },
    verifiedText: {
      fontSize: 10,
      fontWeight: typography.fontWeight.semibold,
      color: '#15803D',
    },
    bankLast4: {
      fontSize: typography.fontSize.sm,
      color: colors['app-text-muted'] ?? '#6B7280',
    },
    bankCardActions: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-around',
      paddingVertical: paddingTokens.md,
      paddingHorizontal: paddingTokens.xl,
      borderTopWidth: StyleSheet.hairlineWidth,
      borderTopColor: '#F9FAFA',
      backgroundColor: '#F9FAFB80',
    },
    bankActionBtn: {
      paddingVertical: 4,
    },
    editDetailsText: {
      fontSize: typography.fontSize.sm,
      fontWeight: typography.fontWeight.medium,
      color: '#01176A',
    },
    removeBankText: {
      fontSize: typography.fontSize.sm,
      fontWeight: typography.fontWeight.medium,
      color: '#EF4444',
    },
    bankSecurityBanner: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: '#135BEC0D',
      padding: paddingTokens.lg,
      borderRadius: borderRadius.xl,
      marginTop: margin.lg,
      borderColor: '#135BEC1A',
      borderWidth: 1,
      gap: margin.md,
    },
    bankSecurityText: {
      flex: 1,
      fontSize: typography.fontSize.sm,
      fontWeight: typography.fontWeight.medium,
      color: '#135BECCC',
      lineHeight: 20,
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
