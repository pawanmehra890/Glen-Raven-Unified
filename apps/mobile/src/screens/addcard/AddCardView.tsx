import React, { useState, useMemo } from 'react';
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
import { LinearGradient } from 'expo-linear-gradient';
import FontAwesome from '@expo/vector-icons/FontAwesome';

import { Header } from '@/src/components/ui/Header';
import { Toggle } from '@/src/components/ui/Toggle';
import { Button } from '@/src/components/ui/Button';
import { TextInput } from '@/src/components/ui/TextInput';
import {
  borderRadius,
  margin,
  padding as paddingTokens,
  typography,
} from '@glen-raven/ui';
import { useTheme } from '@glen-raven/ui/themes';

const CHIP_GOLD = '#D4AF37';

function getCardBrand(num: string): 'visa' | 'mastercard' | null {
  const digits = num.replace(/\D/g, '');
  if (digits.length < 1) return null;
  if (digits[0] === '4') return 'visa';
  if (digits.length >= 2) {
    const two = parseInt(digits.slice(0, 2), 10);
    const four = digits.length >= 4 ? parseInt(digits.slice(0, 4), 10) : 0;
    if (two >= 51 && two <= 55) return 'mastercard';
    if (four >= 2221 && four <= 2720) return 'mastercard';
  }
  return null;
}

function formatCardNumber(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 16);
  const groups = digits.match(/.{1,4}/g) ?? [];
  return groups.join(' ').trim();
}

function formatExpiry(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

function displayCardNumber(formatted: string): string {
  const digits = formatted.replace(/\s/g, '');
  if (!digits) return '.... .... .... ....';
  const groups: string[] = [];
  for (let i = 0; i < 4; i++) {
    const chunk = digits.slice(i * 4, (i + 1) * 4);
    groups.push(chunk ? chunk.padEnd(4, '.') : '....');
  }
  return groups.join(' ');
}

interface Props {
  onBack: () => void;
  mode?: 'add' | 'edit';
  initialCardData?: {
    cardNumber: string;
    expiry: string;
    cvv: string;
    cardholderName: string;
    saveForFuture?: boolean;
  };
  onSaveCard?: (data: {
    cardNumber: string;
    expiry: string;
    cvv: string;
    cardholderName: string;
    saveForFuture: boolean;
  }) => void;
  onRemoveCard?: () => void;
}

export default function AddCardView({
  onBack,
  mode = 'add',
  initialCardData,
  onSaveCard,
  onRemoveCard,
}: Props) {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const dynamicStyles = styles(colors);

  const [cardNumberRaw, setCardNumberRaw] = useState(
    initialCardData?.cardNumber?.replace(/\s/g, '') || ''
  );
  const [expiryRaw, setExpiryRaw] = useState(
    initialCardData?.expiry?.replace('/', '') || ''
  );
  const [cvv, setCvv] = useState(initialCardData?.cvv || '');
  const [cardholderName, setCardholderName] = useState(
    initialCardData?.cardholderName || ''
  );
  const [saveForFuture, setSaveForFuture] = useState(
    initialCardData?.saveForFuture ?? true
  );

  const cardNumberFormatted = useMemo(
    () => formatCardNumber(cardNumberRaw),
    [cardNumberRaw]
  );
  const expiryFormatted = useMemo(() => formatExpiry(expiryRaw), [expiryRaw]);
  const cardBrand = useMemo(() => getCardBrand(cardNumberRaw), [cardNumberRaw]);

  const displayNumber = displayCardNumber(cardNumberFormatted);
  const displayName = cardholderName.trim() || 'YOUR NAME';
  const displayExpiry = expiryFormatted || '00/00';

  const handleCardNumberChange = (text: string) => {
    const digits = text.replace(/\D/g, '').slice(0, 16);
    setCardNumberRaw(digits);
  };

  const handleExpiryChange = (text: string) => {
    const digits = text.replace(/\D/g, '').slice(0, 4);
    setExpiryRaw(digits);
  };

  const handleCvvChange = (text: string) => {
    setCvv(text.replace(/\D/g, '').slice(0, 4));
  };

  const handleSave = () => {
    const fullNumber = cardNumberRaw.replace(/\D/g, '');
    if (
      fullNumber.length < 15 ||
      expiryFormatted.length < 5 ||
      !cvv.trim() ||
      !cardholderName.trim()
    ) {
      return;
    }
    onSaveCard?.({
      cardNumber: fullNumber,
      expiry: expiryFormatted,
      cvv: cvv.trim(),
      cardholderName: cardholderName.trim(),
      saveForFuture,
    });
  };

  const primaryDark = colors['app-button-primary-dark'] ?? '#001A4D';
  const canSave =
    cardNumberRaw.replace(/\D/g, '').length >= 15 &&
    expiryFormatted.length === 5 &&
    cvv.trim().length >= 3 &&
    cardholderName.trim().length > 0;

  return (
    <SafeAreaView
      style={dynamicStyles.safeArea}
      edges={['top', 'left', 'right']}
    >
      <Header
        title={mode === 'edit' ? 'Edit Card' : 'Add New Card'}
        onBack={onBack}
      />

      <ScrollView
        style={dynamicStyles.scroll}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={[
          dynamicStyles.content,
          { paddingBottom: insets.bottom + paddingTokens.xl + 100 },
        ]}
      >
        {/* Virtual card */}
        <View style={dynamicStyles.cardContainer}>
          <LinearGradient
            colors={['#135BEC', '#2B76FF', '#0A48C4']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={dynamicStyles.virtualCard}
          >
            <View style={dynamicStyles.cardTopRow}>
              <View style={dynamicStyles.chip}>
                <FontAwesome name="microchip" size={16} color="#ffffff" />
              </View>
              <Text style={dynamicStyles.cardBrandText}>
                {cardBrand === 'visa'
                  ? 'VISA'
                  : cardBrand === 'mastercard'
                    ? 'Mastercard'
                    : 'VISA'}
              </Text>
            </View>
            <Text style={dynamicStyles.cardNumberDisplay}>{displayNumber}</Text>
            <View style={dynamicStyles.cardBottomRow}>
              <View>
                <Text style={dynamicStyles.cardLabel}>CARD HOLDER</Text>
                <Text style={dynamicStyles.cardValue} numberOfLines={1}>
                  {displayName}
                </Text>
              </View>
              <View style={dynamicStyles.expiryBlock}>
                <Text style={dynamicStyles.cardLabel}>EXPIRES</Text>
                <Text style={dynamicStyles.cardValue}>{displayExpiry}</Text>
              </View>
            </View>
          </LinearGradient>
        </View>

        {/* Card Number */}
        <Text style={dynamicStyles.fieldLabel}>Card Number</Text>
        <View style={dynamicStyles.inputRow}>
          <TextInput
            placeholder="0000 0000 0000 0000"
            value={cardNumberFormatted}
            onChangeText={handleCardNumberChange}
            keyboardType="numeric"
            appearance="underlined"
            borderColor="#DBDFE6"
            backgroundColor="#ffffff"
            borderRadius={25}
            containerStyle={dynamicStyles.inputContainer}
          />
          <FontAwesome
            name="credit-card"
            size={20}
            color={colors['app-text-muted'] ?? '#9CA3AF'}
            style={dynamicStyles.inputIconRight}
          />
        </View>

        {/* Expiry & CVV */}
        <View style={dynamicStyles.row}>
          <View style={dynamicStyles.half}>
            <Text style={dynamicStyles.fieldLabel}>Expiry Date</Text>
            <TextInput
              placeholder="MM/YY"
              value={expiryFormatted}
              onChangeText={handleExpiryChange}
              keyboardType="numeric"
              appearance="underlined"
              borderColor="#DBDFE6"
              backgroundColor="#ffffff"
              borderRadius={25}
              containerStyle={dynamicStyles.inputContainer}
            />
          </View>
          <View style={dynamicStyles.half}>
            <Text style={dynamicStyles.fieldLabel}>CVV</Text>
            <View style={dynamicStyles.cvvRow}>
              <TextInput
                placeholder="123"
                value={cvv}
                onChangeText={handleCvvChange}
                keyboardType="numeric"
                appearance="underlined"
                borderColor="#DBDFE6"
                backgroundColor="#ffffff"
                borderRadius={25}
                containerStyle={dynamicStyles.inputContainer}
                inputStyle={dynamicStyles.cvvInput}
              />
              <Pressable hitSlop={12} style={dynamicStyles.cvvHelp}>
                <FontAwesome
                  name="question-circle"
                  size={20}
                  color={colors['app-text-muted'] ?? '#9CA3AF'}
                />
              </Pressable>
            </View>
          </View>
        </View>

        {/* Cardholder Name */}
        <Text style={dynamicStyles.fieldLabel}>Card Holder Name</Text>
        <TextInput
          placeholder="John Doe"
          value={cardholderName}
          onChangeText={setCardholderName}
          appearance="underlined"
          borderColor="#DBDFE6"
          backgroundColor="#ffffff"
          borderRadius={25}
          containerStyle={dynamicStyles.inputContainer}
        />

        {/* Save for future use */}
        <View style={dynamicStyles.toggleRow}>
          <View style={dynamicStyles.toggleTextWrap}>
            <Text style={dynamicStyles.toggleTitle}>Save for future use</Text>
            <Text style={dynamicStyles.toggleSubtitle}>
              Faster checkout for next time
            </Text>
          </View>
          <Toggle
            value={saveForFuture}
            onValueChange={setSaveForFuture}
            size="small"
            activeColor="#135BEC"
          />
        </View>

        {/* Security message */}
        <View style={dynamicStyles.securityRow}>
          <FontAwesome name="check-circle" size={18} color="#22C55E" />
          <Text style={dynamicStyles.securityText}>
            100% Secure Payment • AES-256 Encrypted
          </Text>
        </View>
      </ScrollView>

      {/* Save Card button */}
      <View
        style={[
          dynamicStyles.footerBtnWrap,
          { paddingBottom: insets.bottom + margin.sm },
        ]}
      >
        <Button
          title="Save Card"
          onPress={handleSave}
          variant="primarySolid"
          size="large"
          fullWidth
          containerStyle={{
            ...dynamicStyles.button,
          }}
          disabled={!canSave}
        />
        {mode === 'edit' && onRemoveCard && (
          <Button
            title="Remove Card"
            onPress={onRemoveCard}
            variant="secondary"
            size="large"
            fullWidth
            containerStyle={{
              ...dynamicStyles.button,
              marginTop: margin.md,
              backgroundColor: '#DEDEDE',
            }}
            textColor="#D31145"
          />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = (colors: Record<string, string>) =>
  StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: colors['app-bg'],
    },
    scroll: { flex: 1 },
    content: {
      paddingHorizontal: paddingTokens.xl,
      paddingTop: margin.lg,
    },
    cardContainer: {
      alignItems: 'center',
      marginBottom: margin.xl,
    },
    virtualCard: {
      width: '100%',
      maxWidth: 340,
      aspectRatio: 1.586,
      borderRadius: 16,
      padding: paddingTokens.lg,
      ...Platform.select({
        ios: {
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.2,
          shadowRadius: 8,
        },
        android: { elevation: 6 },
      }),
    },
    cardTopRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: margin.xl,
    },
    chip: {
      width: 40,
      height: 32,
      borderRadius: 6,
      backgroundColor: CHIP_GOLD,
      alignItems: 'center',
      justifyContent: 'center',
    },
    cardBrandText: {
      fontSize: 16,
      fontWeight: typography.fontWeight.bold,
      color: '#FFFFFF',
      letterSpacing: 1,
    },
    cardNumberDisplay: {
      fontSize: typography.fontSize['3xl'],
      fontWeight: typography.fontWeight.semibold,
      color: '#FFFFFF',
      letterSpacing: 2,
      marginBottom: margin.xl,
    },
    cardBottomRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-end',
    },
    cardLabel: {
      fontSize: 10,
      fontWeight: typography.fontWeight.medium,
      color: 'rgba(255,255,255,0.7)',
      letterSpacing: 1,
      marginBottom: 2,
    },
    cardValue: {
      fontSize: 14,
      fontWeight: typography.fontWeight.bold,
      color: '#FFFFFF',
    },
    expiryBlock: {
      alignItems: 'flex-end',
    },
    fieldLabel: {
      fontSize: typography.fontSize.base,
      fontWeight: typography.fontWeight.bold,
      color: colors['app-text-primary'] ?? '#111318',
      marginBottom: margin.xs,
    },
    inputRow: {
      position: 'relative',
      marginBottom: margin.md,
    },
    inputIconRight: {
      position: 'absolute',
      right: 14,
      top: 14,
    },
    row: {
      flexDirection: 'row',
      gap: margin.md,
      marginBottom: margin.md,
    },
    half: { flex: 1 },
    cvvRow: {
      position: 'relative',
    },
    cvvInput: {
      paddingRight: 44,
    },
    cvvHelp: {
      position: 'absolute',
      right: 12,
      top: 14,
    },
    toggleRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      backgroundColor: colors['app-bg'],
      paddingVertical: margin.md,
      marginBottom: margin.lg,
    },
    toggleTextWrap: {
      flex: 1,
    },
    toggleTitle: {
      fontSize: typography.fontSize.base,
      fontWeight: typography.fontWeight.semibold,
      color: colors['app-text-primary'] ?? '#111318',
    },
    toggleSubtitle: {
      fontSize: typography.fontSize.sm,
      color: colors['app-text-muted'] ?? '#9CA3AF',
      marginTop: 2,
    },
    securityRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      paddingVertical: margin.lg,
      paddingHorizontal: paddingTokens.md,
      backgroundColor: '#F9FAFB',
      borderColor: '#E5E7EB',
      borderWidth: 1,
      borderRadius: borderRadius['2xl'],
    },
    securityText: {
      fontSize: typography.fontSize.sm,
      fontWeight: typography.fontWeight.medium,
      color: colors['app-text-muted'] ?? '#6B7280',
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
    saveBtn: {
      paddingVertical: paddingTokens.lg,
      borderRadius: borderRadius.xl,
      alignItems: 'center',
      justifyContent: 'center',
    },
    saveBtnDisabled: {
      opacity: 0.5,
    },
    saveBtnText: {
      fontSize: typography.fontSize.base,
      fontWeight: typography.fontWeight.semibold,
      color: '#FFFFFF',
    },
    pressed: { opacity: 0.85 },
    button: {
      borderRadius: 12,
    },
    inputContainer: {
      marginBottom: 0,
    },
  });
