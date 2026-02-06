
import { SelectedIcon, LocationIcon, EditLocationIcon, BoxIcon, AddAddressIcon, TruckSmallIcon } from '@/assets/icons';
import { typography, padding, margin, borderRadius } from '@glen-raven/ui';
import { StyleSheet, Text, View, TextInput, Pressable, Platform, TouchableOpacity } from 'react-native'
import { useTheme } from '@glen-raven/ui/themes';
import React, { useMemo, useState, useCallback, useEffect } from 'react'

export type PurchaseMode = 'quantity' | 'sample';
export type AddAddressData = {
    companyName: string;
    firstName: string;
    lastName: string;
    phoneNo: string;
    emailAddress: string;
    countryRegion: string;
    streetAddress: string;
    addressLine1: string;
    city: string;
    state: string;
    zipPostalCode: string;
    hasAddress: boolean;
};
export type PriceBreakRow = {
    qtyLabel: string;
    priceLabel: string;
};
export type ProductDetailsData = {


    locationLabel: string;
    estDeliveryValue: string;
    pickupAtValue: string;

    accordion: {
        description: string;
        infoGuide: string;
        specifications: string;
    };

};
export type AddressItem = {
    id: string;
    label: string;
    data: AddAddressData;
};

function RadioOption({
    label,
    selected,
    onPress,
    styles,
}: {
    label: string;
    selected: boolean;
    onPress: () => void;
    styles: ReturnType<typeof makeStyles>;
}) {
    return (
        <Pressable
            onPress={onPress}
            style={({ pressed }) => [styles.radioOption, pressed && styles.pressed]}
        >
            {selected ? (
                <SelectedIcon width={18} height={18} />
            ) : (
                <View style={styles.radioSquareUnselected} />
            )}
            <Text style={styles.radioText}>{label}</Text>
        </Pressable>
    );
}
const QTY_UNIT_SUFFIX = 'yard';
const SAMPLE_UNIT_SUFFIX = 'each';
const DELIVERY_LABEL = 'Delivery';
const IN_STOCK = 'In Stock';
const EST_DELIVERY_LABEL = 'Est. Delivery :';
const PICKUP_AT_LABEL = 'Pick Up At :';
const PICKUP_LABEL = 'Pick Up';

const { fontSize, fontWeight } = typography;

const AddQuantityPopup = ({ onClose }: { onClose: () => void }) => {
    const { colors } = useTheme();
    const styles = useMemo(() => makeStyles(colors), [colors]);

    const [data, setData] = useState<ProductDetailsData | null>(null);
    const [sampleQty, setSampleQty] = useState('2');
    const [mode, setMode] = useState('quantity');
    const [qtyYards, setQtyYards] = useState('3');
    const [selectedAddressId, setSelectedAddressId] = useState<string | null>(
        null
    );
    const [addresses, setAddresses] = useState<AddressItem[]>([]);
    const [activeView, setActiveView] = useState('details');
    const [isAddressSheetOpen, setIsAddressSheetOpen] = useState(false);
    const [draftAddress, setDraftAddress] = useState<AddAddressData | null>(null);

    useEffect(() => {
        setData({
            // hasAddress: addresses.length > 0,
            locationLabel: 'Add delivery address',
            estDeliveryValue: 'Oct 28 - Nov 2 2025',
            pickupAtValue: 'Miami Street , ..',

            accordion: {
                description:
                    'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
                infoGuide:
                    'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa.',
                specifications:
                    'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam.',
            },
        });
    }, [])




    const onChangeQtyYards = useCallback((next: string) => setQtyYards(next), []);
    const onChangeMode = useCallback((next: PurchaseMode) => setMode(next), []);
    const onChangeSampleQty = useCallback(
        (next: string) => setSampleQty(next),
        []
    );
    const onOpenAddressSheet = useCallback(() => {
        if (!addresses.length) return;
        setIsAddressSheetOpen(true);
    }, [addresses.length]);

    const onAddAddress = useCallback(() => {
        setDraftAddress(null);
        setActiveView('addAddress');
    }, []);

    const selectedAddress = useMemo(() => {
        if (!selectedAddressId) return null;
        return addresses.find(a => a.id === selectedAddressId) ?? null;
    }, [addresses, selectedAddressId]);
    const locationLabel = useMemo(() => {
        if (selectedAddress) {
            const a = selectedAddress.data;
            const line = [a.zipPostalCode?.trim(), a.city?.trim(), a.state?.trim()]
                .filter(Boolean)
                .join(', ');
            return line.length ? line : selectedAddress.label;
        }
        return data?.locationLabel ?? 'Add delivery address';
    }, [selectedAddress, data?.locationLabel]);







    //   const dynamicStyles = styles(colors);
    return (
        <View>
            <View style={styles.modeCard}>
                <View style={styles.modeTwoCol}>
                    <View style={styles.modeCol}>
                        <RadioOption
                            label="Quantity"
                            selected={mode === 'quantity'}
                            onPress={() => onChangeMode('quantity')}
                            styles={styles}
                        />

                        <View style={styles.unitInputWrap}>
                            <TextInput
                                value={qtyYards}
                                onChangeText={onChangeQtyYards}
                                placeholder="0"
                                keyboardType="number-pad"
                                style={styles.unitInput}
                                placeholderTextColor={colors['app-text-muted'] || '#AFAFAF'}
                            />

                            <View style={styles.unitSuffix}>
                                <Text style={styles.unitSuffixText}>{QTY_UNIT_SUFFIX}</Text>
                            </View>
                        </View>
                    </View>

                    <View style={styles.modeCol}>
                        <RadioOption
                            label="Sample"
                            selected={mode === 'sample'}
                            onPress={() => onChangeMode('sample')}
                            styles={styles}
                        />

                        <View style={styles.unitInputWrap}>
                            <TextInput
                                value={sampleQty}
                                onChangeText={onChangeSampleQty}
                                placeholder="0"
                                keyboardType="number-pad"
                                style={styles.unitInput}
                                placeholderTextColor={colors['app-text-muted'] || '#AFAFAF'}
                            />

                            <View style={styles.unitSuffix}>
                                <Text style={styles.unitSuffixText}>
                                    {SAMPLE_UNIT_SUFFIX}
                                </Text>
                            </View>
                        </View>
                    </View>
                </View>
            </View>
            <View style={styles.deliveryCard}>
                <View style={styles.deliveryTopRow}>
                    <Text style={styles.deliveryLeft}>{DELIVERY_LABEL}</Text>
                    <Text style={styles.deliveryRight}>{IN_STOCK}</Text>
                </View>

                <View style={styles.deliveryBottomRow}>
                    <View style={styles.locationLeft}>
                        <LocationIcon width={20} height={20} />
                        <Text style={styles.locationText} numberOfLines={1}>
                            {locationLabel}
                        </Text>
                    </View>

                    {true ? (
                        <Pressable
                            onPress={onOpenAddressSheet}
                            hitSlop={10}
                            style={({ pressed }) => pressed && styles.pressed}
                        >
                            <EditLocationIcon width={14} height={14} />
                        </Pressable>
                    ) : (
                        <Pressable
                            onPress={onAddAddress}
                            hitSlop={10}
                            style={({ pressed }) => pressed && styles.pressed}
                        >
                            <AddAddressIcon width={18} height={18} />
                        </Pressable>
                    )}
                </View>

                <View style={styles.estRow}>
                    <View style={styles.estLeft}>
                        <TruckSmallIcon width={20} height={20} />
                        <Text style={styles.estLabel}>{EST_DELIVERY_LABEL} </Text>
                        <Text style={styles.estValue}>{data?.estDeliveryValue}</Text>
                    </View>
                </View>

                <View style={styles.deliveryCard}>
                    <View style={styles.deliveryTopRow}>
                        <Text style={styles.deliveryLeft}>{PICKUP_LABEL}</Text>
                        <Text style={styles.deliveryRight}>{IN_STOCK}</Text>
                    </View>

                    <View style={styles.pickupRow}>
                        <View style={styles.pickupLeft}>
                            <BoxIcon width={20} height={20} />
                            <Text style={styles.estLabel}>{PICKUP_AT_LABEL} </Text>
                            <Text style={styles.estValue}>{'Miami Street , ..'}</Text>
                        </View>
                    </View>
                </View>
                <TouchableOpacity onPress={onClose} style={styles.addToCartButton}>
                    <Text style={styles.addToCartText}>{"Add Quantity+"}</Text>
                </TouchableOpacity>

            </View>
        </View>
    )
}

export default AddQuantityPopup

const makeStyles = (colors: any) =>
    StyleSheet.create({

        modeCard: {
            marginTop: margin.lg,
            width: '100%',
            borderRadius: borderRadius.xl,
            backgroundColor: colors['app-bg-paper'] || '#FFFFFF',
            padding: padding.lg,
            rowGap: 16,
            ...Platform.select({
                ios: {
                    shadowColor: colors.foreground || '#000',
                    shadowOffset: { width: 0, height: 0 },
                    shadowOpacity: 0.12,
                    shadowRadius: 6,
                },
                android: { elevation: 4 },
            }),
        },
        radioOption: { flexDirection: 'row', alignItems: 'center', columnGap: 10 },
        radioSquareUnselected: {
            width: 18,
            height: 18,
            borderRadius: 2,
            borderWidth: 2,
            borderColor: colors['app-text-primary'] || '#000',
            backgroundColor: 'transparent',
        },
        radioText: {
            fontSize: typography.fontSize.base,
            fontWeight: typography.fontWeight.medium,
            color: colors['app-text-primary'] || '#000',
            includeFontPadding: false,
        },
        pressed: { opacity: 0.85 },
        modeTwoCol: { flexDirection: 'row', columnGap: 14 },
        modeCol: { flex: 1, rowGap: 12 },
        unitInputWrap: {
            height: 48,
            width: '100%',
            borderWidth: 0.6,
            borderColor: colors['app-border-subtle'] || '#AFAFAF',
            borderRadius: borderRadius.xl,
            overflow: 'hidden',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: colors['app-bg-paper'] || '#FFFFFF',
        },
        unitInput: {
            flex: 1,
            height: '100%',
            paddingLeft: 18,
            paddingRight: 12,
            fontSize: typography.fontSize.base,
            color: colors['app-text-primary'] || '#000',
        },
        unitSuffix: {
            height: '100%',
            minWidth: 50,
            paddingHorizontal: 14,
            backgroundColor: colors['app-border-subtle'] || '#AFAFAF',
            alignItems: 'center',
            justifyContent: 'center',
        },
        unitSuffixText: {
            fontSize: typography.fontSize.base,
            fontWeight: typography.fontWeight.medium,
            color: colors['app-text-primary'] || '#000',
        },
        deliveryCard: {
            marginTop: margin.lg,
            width: '100%',
            borderRadius: borderRadius.xl,
            backgroundColor: colors['app-bg'],
            padding: padding.lg,
            rowGap: 12,
        },
        deliveryTopRow: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 10,
        },
        deliveryLeft: {
            fontSize: typography.fontSize.base,
            fontWeight: typography.fontWeight.medium,
            color: colors['app-text-primary'] || '#000',
        },
        deliveryRight: {
            fontSize: typography.fontSize.sm,
            fontWeight: typography.fontWeight.medium,
            color: (colors['app-success-text'] as string) || '#00C40A',
        },
        deliveryBottomRow: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            columnGap: 12,
        },
        locationLeft: {
            flexDirection: 'row',
            alignItems: 'center',
            columnGap: 8,
            flex: 1,
            minWidth: 0,
        },
        locationText: {
            flex: 1,
            minWidth: 0,
            fontSize: typography.fontSize.base,
            fontWeight: typography.fontWeight.medium,
            color: colors['app-text-primary'] || '#000',
        },

        estRow: { flexDirection: 'row', alignItems: 'center', marginTop: 10 },
        estLeft: {
            flexDirection: 'row',
            alignItems: 'center',
            columnGap: 8,
            flexWrap: 'wrap',
        },
        estLabel: {
            fontSize: typography.fontSize.base,
            fontWeight: typography.fontWeight.medium,
            color: colors['app-text-muted'] || '#737373',
        },
        estValue: {
            fontSize: typography.fontSize.base,
            fontWeight: typography.fontWeight.semibold,
            color: colors['app-text-primary'] || '#000',
        },
        pickupRow: { flexDirection: 'row', alignItems: 'center' },
        pickupLeft: {
            flexDirection: 'row',
            alignItems: 'center',
            columnGap: 8,
            flexWrap: 'wrap',
        },
        addToCartButton: {
            backgroundColor: colors['app-button-primary-dark'],
            height: 35,
            borderRadius: borderRadius.lg,
            justifyContent: 'center',
            alignItems: 'center',
            width: '100%',
        },
        addToCartText: {
            color: colors['app-bg'],
            fontSize: fontSize.sm,
            fontWeight: fontWeight.semibold,
        },
    })