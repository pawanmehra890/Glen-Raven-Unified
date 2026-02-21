// apps/mobile/src/screens/productdetails/ProductDetailsView.tsx

import { useEffect, useMemo, useRef, useState } from 'react';
import { useAuthStore } from '@glen-raven/shared';
import {
  ActivityIndicator,
  Dimensions,
  Image,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  NativeScrollEvent,
  NativeSyntheticEvent,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import BottomSheet from '@/src/components/ui/BottomSheet';
import { Header } from '@/src/components/ui/Header';

import ProductCard from '@/src/components/ui/ProductCard';

import {
  AddAddressIcon,
  AddIcon,
  ArrowForwardIcon,
  BoxIcon,
  EditLocationIcon,
  ListAddIcon,
  LocationBlueIcon,
  LocationIcon,
  PlusIcon,
  SelectedIcon,
  ShareIcon,
  TruckSmallIcon,
} from '@/assets/icons';

import {
  borderRadius,
  margin,
  padding as paddingTokens,
  typography,
} from '@glen-raven/ui';
import { useTheme } from '@glen-raven/ui/themes';
import { useRouter } from 'expo-router';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export type PriceBreakRow = {
  qtyLabel: string;
  priceLabel: string;
};

export type PurchaseMode = 'quantity' | 'sample';

export type ProductItem = {
  id: string;
  title: string;
  price: string;
  imageUrl: string;
  hasPlusBadge?: boolean;
  hasNewArrivalBadge?: boolean;
};

type AccordionData = {
  description: string;
  infoGuide: string;
  specifications: string;
};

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
};

export type AddressItem = {
  id: string;
  label: string;
  data: AddAddressData;
};

interface Props {
  images: string[];
  selectedIndex: number;
  onSelectImage: (index: number) => void;
  onOpenImageViewer?: () => void;

  onShare?: () => void;

  productId: string;
  title: string;
  priceRange: string;
  unitLabel: string;

  discountLabel: string;
  originalPriceRange: string;
  originalUnitLabel: string;

  priceBreaks: PriceBreakRow[];

  mode: PurchaseMode;
  onChangeMode: (m: PurchaseMode) => void;

  qtyYards: string;
  onChangeQtyYards: (v: string) => void;

  sampleQty: string;
  onChangeSampleQty: (v: string) => void;

  // ✅ loading state for Delivery card (shipping + delivery estimate combined in controller)
  isAddressLoading: boolean;

  // ✅ loading state for Pickup card
  isPickupLoading: boolean;

  // ✅ stock labels (from API)
  deliveryStockLabel: string; // "In Stock" | "Out of Stock" | "Checking"
  pickupStockLabel: string;

  hasAddress: boolean;
  locationLabel: string;

  onOpenAddressSheet?: () => void;
  onAddAddress?: () => void;

  isAddressSheetOpen: boolean;
  addresses: AddressItem[];
  selectedAddressId: string | null;
  onCloseAddressSheet: () => void;
  onSelectAddressFromSheet: (id: string) => void;
  onPressAddNewFromSheet: () => void;

  estDeliveryValue: string;
  pickupAtValue: string;

  accordion: AccordionData;

  youMayAlsoLike: ProductItem[];
  recentlyViewed: ProductItem[];

  onAddToList?: () => void;
  onAddToCart?: () => void;
}

function NetworkImageBox({
  uri,
  boxStyle,
  placeholderStyle,
  imageStyle,
  onPress,
}: {
  uri: string;
  boxStyle: any;
  placeholderStyle: any;
  imageStyle: any;
  onPress?: () => void;
}) {
  const [failed, setFailed] = useState(false);
  const Wrapper: any = onPress ? Pressable : View;
  const wrapperProps = onPress ? { onPress } : {};

  if (failed || !uri) return <View style={[placeholderStyle, boxStyle]} />;

  return (
    <Wrapper {...wrapperProps} style={boxStyle}>
      <Image
        source={{ uri }}
        style={imageStyle}
        resizeMode="cover"
        onError={() => setFailed(true)}
      />
    </Wrapper>
  );
}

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

function ExpandableCard({
  title,
  open,
  onToggle,
  body,
  styles,
}: {
  title: string;
  open: boolean;
  onToggle: () => void;
  body: string;
  styles: ReturnType<typeof makeStyles>;
}) {
  return (
    <View style={styles.expandCard}>
      <Pressable
        onPress={onToggle}
        style={({ pressed }) => [
          styles.expandHeader,
          pressed && styles.pressed,
        ]}
      >
        <Text style={styles.expandTitle}>{title}</Text>

        <View
          style={[
            styles.expandArrowWrap,
            { transform: [{ rotate: open ? '-90deg' : '90deg' }] },
          ]}
        >
          <ArrowForwardIcon width={18} height={18} />
        </View>
      </Pressable>

      {open ? <Text style={styles.expandBodyText}>{body}</Text> : null}
    </View>
  );
}

export default function ProductDetailsView(props: Props) {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const { isGuest } = useAuthStore();
  const styles = useMemo(() => makeStyles(colors), [colors]);

  const {
    images,
    selectedIndex,
    onSelectImage,
    onOpenImageViewer,
    onShare,

    productId,
    title,
    priceRange,
    unitLabel,

    discountLabel,
    originalPriceRange,
    originalUnitLabel,

    priceBreaks,

    mode,
    onChangeMode,
    qtyYards,
    onChangeQtyYards,
    sampleQty,
    onChangeSampleQty,

    isAddressLoading,
    isPickupLoading,

    deliveryStockLabel,
    pickupStockLabel,

    hasAddress,
    locationLabel,
    onOpenAddressSheet,
    onAddAddress,

    isAddressSheetOpen,
    addresses,
    selectedAddressId,
    onCloseAddressSheet,
    onSelectAddressFromSheet,
    onPressAddNewFromSheet,

    estDeliveryValue,
    pickupAtValue,

    accordion,
    youMayAlsoLike,
    recentlyViewed,

    onAddToList,
    onAddToCart,
  } = props;

  const [openDesc, setOpenDesc] = useState(false);
  const [openInfo, setOpenInfo] = useState(false);
  const [openSpecs, setOpenSpecs] = useState(false);
  const router = useRouter();

  const selectedUri = useMemo(() => {
    if (!images?.length) return '';
    const safeIndex = Math.min(Math.max(selectedIndex, 0), images.length - 1);
    return images[safeIndex];
  }, [images, selectedIndex]);

  const bottomPad = insets.bottom + 110;

  const MAIN_MAX_WIDTH = 450;
  const mainPagerWidth = useMemo(() => {
    const horizontalPadding = paddingTokens.xl * 2;
    return Math.min(SCREEN_WIDTH - horizontalPadding, MAIN_MAX_WIDTH);
  }, []);

  const mainPagerRef = useRef<ScrollView>(null);

  useEffect(() => {
    if (!images?.length) return;
    const safeIndex = Math.min(Math.max(selectedIndex, 0), images.length - 1);

    requestAnimationFrame(() => {
      mainPagerRef.current?.scrollTo({
        x: safeIndex * mainPagerWidth,
        y: 0,
        animated: true,
      });
    });
  }, [images?.length, selectedIndex, mainPagerWidth]);

  const onMainPagerMomentumEnd = (
    e: NativeSyntheticEvent<NativeScrollEvent>
  ) => {
    if (!images?.length) return;
    const x = e.nativeEvent.contentOffset.x ?? 0;
    const idx = Math.round(x / mainPagerWidth);
    const clamped = Math.min(Math.max(idx, 0), images.length - 1);

    if (clamped !== selectedIndex) onSelectImage(clamped);
  };

  const deliveryStockStyle =
    deliveryStockLabel === 'In Stock' ? styles.stockIn : styles.stockOut;

  const pickupStockStyle =
    pickupStockLabel === 'In Stock' ? styles.stockIn : styles.stockOut;

  return (
    <View style={[styles.screen, { paddingTop: insets.top }]}>
      <Header
        title="Product Description"
        onBack={() => {
          router.back();
        }}
        onRightPress={onShare}
        rightIcon={<ShareIcon width={18} height={18} />}
      />

      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: bottomPad }]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* ✅ MAIN IMAGE - SWIPEABLE */}
        <View style={styles.mainImageWrap}>
          <View style={[styles.mainImageBox, { width: mainPagerWidth }]}>
            <ScrollView
              ref={mainPagerRef}
              horizontal
              pagingEnabled
              showsHorizontalScrollIndicator={false}
              bounces={false}
              decelerationRate="fast"
              onMomentumScrollEnd={onMainPagerMomentumEnd}
              scrollEventThrottle={16}
            >
              {images?.length ? (
                images.map((uri, idx) => (
                  <View
                    key={`${uri}-${idx}`}
                    style={{ width: mainPagerWidth, height: '100%' }}
                  >
                    <NetworkImageBox
                      uri={uri}
                      onPress={onOpenImageViewer}
                      boxStyle={styles.mainImagePagerItem}
                      placeholderStyle={styles.mainImagePlaceholder}
                      imageStyle={styles.mainImageFill}
                    />
                  </View>
                ))
              ) : (
                <View style={styles.mainImagePlaceholder} />
              )}
            </ScrollView>
          </View>
        </View>

        {/* Thumbnails */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.thumbRow}
        >
          {images.map((uri, idx) => {
            const active = idx === selectedIndex;
            return (
              <NetworkImageBox
                key={`${uri}-${idx}`}
                uri={uri}
                onPress={() => onSelectImage(idx)}
                boxStyle={[styles.thumbBox, active && styles.thumbActiveBorder]}
                placeholderStyle={[
                  styles.thumbPlaceholder,
                  active && styles.thumbActiveBorder,
                ]}
                imageStyle={styles.thumbFill}
              />
            );
          })}
        </ScrollView>

        <Text style={styles.productIdText}>{productId}</Text>
        <Text style={styles.productTitleText}>{title}</Text>

        <View style={styles.priceRow}>
          <Text style={styles.priceText}>
            {isGuest ? 'Login for Price' : priceRange}
          </Text>
          {!isGuest && <Text style={styles.unitText}>{unitLabel}</Text>}
        </View>

        <View style={styles.discountRow}>
          <View style={styles.discountBadge}>
            <Text style={styles.discountBadgeText}>{discountLabel}</Text>
          </View>

          {!isGuest && (
            <View style={styles.originalPriceRow}>
              <Text style={styles.originalPriceText}>{originalPriceRange}</Text>
              <Text style={styles.originalUnitText}>{originalUnitLabel}</Text>
            </View>
          )}
        </View>

        <View style={styles.qtyTable}>
          <View style={styles.qtyTableRow}>
            <View style={styles.qtyCol}>
              <Text style={styles.tableHeaderText}>Quantity</Text>
            </View>
            <View style={styles.sepCol}>
              <Text style={styles.tableHeaderText}> </Text>
            </View>
            <View style={styles.priceCol}>
              <Text style={styles.tableHeaderText}>Price</Text>
            </View>
          </View>

          {priceBreaks.map(r => (
            <View key={r.qtyLabel} style={styles.qtyTableRow}>
              <View style={styles.qtyCol}>
                <Text style={styles.tableBodyText}>{r.qtyLabel}</Text>
              </View>

              <View style={styles.sepCol}>
                <Text style={styles.tableBodyTextSep}>
                  ---------------------------------------------------------------
                </Text>
              </View>

              <View style={styles.priceCol}>
                <Text style={styles.tableBodyText}>
                  {isGuest ? 'Login for Price' : r.priceLabel}
                </Text>
              </View>
            </View>
          ))}
        </View>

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
                  <Text style={styles.unitSuffixText}>yard</Text>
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
                  <Text style={styles.unitSuffixText}>each</Text>
                </View>
              </View>
            </View>
          </View>
        </View>

        {/* ✅ Delivery card (spinner while controller says loading) */}
        <View style={styles.deliveryCard}>
          {isAddressLoading ? (
            <View style={styles.deliveryLoadingWrap}>
              <ActivityIndicator />
            </View>
          ) : (
            <>
              <View style={styles.deliveryTopRow}>
                <Text style={styles.deliveryLeft}>Delivery</Text>
                <Text style={deliveryStockStyle}>{deliveryStockLabel}</Text>
              </View>

              <View style={styles.deliveryBottomRow}>
                <View style={styles.locationLeft}>
                  <LocationIcon width={20} height={20} />
                  <Text style={styles.locationText} numberOfLines={1}>
                    {locationLabel}
                  </Text>
                </View>

                {hasAddress ? (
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
                  <Text style={styles.estLabel}>Est. Delivery : </Text>
                  <Text style={styles.estValue}>{estDeliveryValue}</Text>
                </View>
              </View>
            </>
          )}
        </View>

        {/* ✅ Pickup card (spinner while pickup API is loading) */}
        <View style={styles.deliveryCard}>
          {isPickupLoading ? (
            <View style={styles.deliveryLoadingWrap}>
              <ActivityIndicator />
            </View>
          ) : (
            <>
              <View style={styles.deliveryTopRow}>
                <Text style={styles.deliveryLeft}>Pick Up</Text>
                <Text style={pickupStockStyle}>{pickupStockLabel}</Text>
              </View>

              <View style={styles.pickupRow}>
                <View style={styles.pickupLeft}>
                  <BoxIcon width={20} height={20} />
                  <Text style={styles.estLabel}>Pick Up At : </Text>
                  <Text style={styles.estValue}>{pickupAtValue}</Text>
                </View>
              </View>
            </>
          )}
        </View>

        <Text style={styles.sectionTitle}>You may also be interested In</Text>

        <View style={styles.recommendedGrid}>
          {youMayAlsoLike.slice(0, 2).map(p => (
            <View key={p.id} style={styles.gridItem}>
              <ProductCard
                id={p.id}
                title={p.title}
                price={p.price}
                image={{ uri: p.imageUrl || selectedUri }}
                hasPlusBadge={p.hasPlusBadge}
                hasNewArrivalBadge={p.hasNewArrivalBadge}
                flag={false}
              />
            </View>
          ))}
        </View>

        <ExpandableCard
          title="Description"
          open={openDesc}
          onToggle={() => setOpenDesc(p => !p)}
          body={accordion.description}
          styles={styles}
        />

        <ExpandableCard
          title="Info Guide"
          open={openInfo}
          onToggle={() => setOpenInfo(p => !p)}
          body={accordion.infoGuide}
          styles={styles}
        />

        <ExpandableCard
          title="Specifications"
          open={openSpecs}
          onToggle={() => setOpenSpecs(p => !p)}
          body={accordion.specifications}
          styles={styles}
        />

        {/* ✅ Recently Viewed (Horizontal scroller from Local Storage) */}
        {recentlyViewed?.length ? (
          <>
            <Text style={[styles.sectionTitle, { marginTop: 32 }]}>
              Recently Viewed
            </Text>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.recentRow}
            >
              {recentlyViewed.map(p => (
                <View key={p.id} style={styles.recentItem}>
                  <ProductCard
                    id={p.id}
                    title={p.title}
                    price={p.price}
                    image={{ uri: p.imageUrl || selectedUri }}
                    hasPlusBadge={p.hasPlusBadge}
                    hasNewArrivalBadge={p.hasNewArrivalBadge}
                    flag={false}
                  />
                </View>
              ))}
            </ScrollView>
          </>
        ) : null}
      </ScrollView>

      <View
        style={[
          styles.bottomBar,
          { paddingBottom: insets.bottom + paddingTokens.md },
        ]}
      >
        <Pressable
          onPress={props.onAddToList}
          style={({ pressed }) => [styles.listBtn, pressed && styles.pressed]}
        >
          <ListAddIcon width={22} height={22} />
        </Pressable>

        <Pressable
          onPress={props.onAddToCart}
          style={({ pressed }) => [styles.addBtn, pressed && styles.pressed]}
        >
          <Text style={styles.addBtnText}>
            {isGuest ? 'Login for Price' : 'Add To Cart'}
          </Text>
          <AddIcon width={18} height={18} color="#ffffff" />
        </Pressable>
      </View>

      <BottomSheet
        visible={isAddressSheetOpen}
        onClose={props.onCloseAddressSheet}
        title="Shipping Address"
        leftActionLabel="Back"
        onLeftActionPress={props.onCloseAddressSheet}
        handleColor="#626262"
        maxHeightPct={0.78}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.sheetList}
        >
          {addresses.map((a, idx) => {
            const active = a.id === selectedAddressId;

            return (
              <Pressable
                key={a.id}
                onPress={() => props.onSelectAddressFromSheet(a.id)}
                style={({ pressed }) => [
                  styles.addressCard,
                  pressed && styles.pressed,
                ]}
              >
                <View style={styles.addressLeft}>
                  <LocationBlueIcon width={40} height={40} />

                  <View style={styles.addressTextWrap}>
                    <Text
                      style={styles.addressTitle}
                    >{`Address ${idx + 1}`}</Text>
                    <Text style={styles.addressSubText} numberOfLines={2}>
                      {a.label}
                    </Text>
                  </View>
                </View>

                <View style={styles.selectorWrap}>
                  {active ? (
                    <View style={styles.selectorOuterSelected}>
                      <View style={styles.selectorInnerRing} />
                    </View>
                  ) : (
                    <View style={styles.selectorOuterUnselected} />
                  )}
                </View>
              </Pressable>
            );
          })}

          <Pressable
            onPress={props.onPressAddNewFromSheet}
            style={({ pressed }) => [
              styles.addNewRowBtn,
              pressed && styles.pressed,
            ]}
          >
            <PlusIcon width={18} height={18} />
            <Text style={styles.addNewRowText}>Add New Address</Text>
          </Pressable>

          <View style={{ height: 10 }} />
        </ScrollView>
      </BottomSheet>
    </View>
  );
}

const makeStyles = (colors: any) =>
  StyleSheet.create({
    screen: { flex: 1, backgroundColor: colors['app-bg'] || '#fff' },

    content: {
      paddingHorizontal: paddingTokens.xl,
      paddingTop: paddingTokens.xl,
    },

    mainImageWrap: { width: '100%', alignItems: 'center' },

    mainImageBox: {
      maxWidth: 450,
      height: 228,
      borderRadius: borderRadius.xl,
      backgroundColor: colors['app-border-subtle'] || '#D9D9D9',
      overflow: 'hidden',
    },

    mainImagePagerItem: {
      width: '100%',
      height: '100%',
      backgroundColor: colors['app-border-subtle'] || '#D9D9D9',
    },

    mainImageFill: {
      ...StyleSheet.absoluteFillObject,
      width: undefined,
      height: undefined,
    },

    mainImagePlaceholder: {
      backgroundColor: colors['app-border-subtle'] || '#D9D9D9',
      width: '100%',
      height: '100%',
    },

    thumbRow: { paddingTop: 12, paddingBottom: 2, columnGap: 10 },
    thumbBox: {
      width: 64,
      height: 51,
      borderRadius: borderRadius.xl,
      backgroundColor: colors['app-border-subtle'] || '#D9D9D9',
      overflow: 'hidden',
    },
    thumbFill: {
      ...StyleSheet.absoluteFillObject,
      width: undefined,
      height: undefined,
    },
    thumbPlaceholder: {
      backgroundColor: colors['app-border-subtle'] || '#D9D9D9',
    },
    thumbActiveBorder: {
      borderWidth: 2,
      borderColor: colors['app-primary'] || '#0A185B',
    },

    productIdText: {
      marginTop: margin.lg,
      fontSize: typography.fontSize.base,
      fontWeight: typography.fontWeight.semibold,
      color: colors['app-primary'] || '#00012B',
    },
    productTitleText: {
      marginTop: margin.md,
      fontSize: typography.fontSize.lg,
      fontWeight: typography.fontWeight.medium,
      lineHeight: 26,
      color: colors['app-text-primary'] || '#000000',
    },

    priceRow: {
      marginTop: margin.lg,
      flexDirection: 'row',
      alignItems: 'center',
      columnGap: 6,
    },
    priceText: {
      fontSize: typography.fontSize.lg,
      fontWeight: typography.fontWeight.bold,
      color: colors['app-text-primary'] || '#000000',
    },
    unitText: {
      fontSize: typography.fontSize.lg,
      fontWeight: typography.fontWeight.medium,
      color: colors['app-text-primary'] || '#000000',
    },

    discountRow: {
      marginTop: margin.sm,
      flexDirection: 'row',
      alignItems: 'center',
      columnGap: 10,
    },
    discountBadge: {
      width: 52,
      height: 27,
      borderRadius: borderRadius.md,
      backgroundColor: (colors['app-success-bg'] as string) || '#00C40A1F',
      alignItems: 'center',
      justifyContent: 'center',
    },
    discountBadgeText: {
      fontSize: typography.fontSize.sm,
      fontWeight: typography.fontWeight.medium,
      color: (colors['app-success-text'] as string) || '#00C40A',
    },
    originalPriceRow: {
      flexDirection: 'row',
      alignItems: 'center',
      columnGap: 4,
    },
    originalPriceText: {
      fontSize: typography.fontSize.base,
      fontWeight: typography.fontWeight.normal,
      color: colors['app-text-muted'] || '#737373',
      textDecorationLine: 'line-through',
    },
    originalUnitText: {
      fontSize: typography.fontSize.sm,
      fontWeight: typography.fontWeight.normal,
      color: colors['app-text-muted'] || '#737373',
    },

    qtyTable: { marginTop: margin.xl, width: '100%', rowGap: 10 },
    qtyTableRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
    },
    qtyCol: { width: 70, alignItems: 'center', justifyContent: 'center' },
    sepCol: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: 6,
    },
    priceCol: { width: 90, alignItems: 'center', justifyContent: 'center' },
    tableHeaderText: {
      fontSize: typography.fontSize.sm,
      fontWeight: typography.fontWeight.medium,
      color: colors['app-text-primary'] || '#000',
      textAlign: 'center',
    },
    tableBodyText: {
      fontSize: typography.fontSize.sm,
      fontWeight: typography.fontWeight.normal,
      color: colors['app-text-muted'] || '#6C6C6C',
      textAlign: 'center',
      marginTop: 4,
    },
    tableBodyTextSep: {
      fontSize: 6,
      fontWeight: typography.fontWeight.normal,
      color: colors['app-text-muted'] || '#6C6C6C',
      textAlign: 'center',
      marginTop: 4,
    },

    modeCard: {
      marginTop: margin.lg,
      width: '100%',
      borderRadius: borderRadius.xl,
      backgroundColor: colors['app-bg-paper'] || '#FFFFFF',
      padding: paddingTokens.lg,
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
    modeTwoCol: { flexDirection: 'row', columnGap: 14 },
    modeCol: { flex: 1, rowGap: 12 },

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
      backgroundColor: colors['app-bg-paper'] || '#FFFFFF',
      padding: paddingTokens.lg,
      rowGap: 12,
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

    deliveryLoadingWrap: {
      width: '100%',
      minHeight: 86,
      alignItems: 'center',
      justifyContent: 'center',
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

    // ✅ stock styles
    stockIn: {
      fontSize: typography.fontSize.sm,
      fontWeight: typography.fontWeight.medium,
      color: (colors['app-success-text'] as string) || '#00C40A',
    },
    stockOut: {
      fontSize: typography.fontSize.sm,
      fontWeight: typography.fontWeight.medium,
      color:
        (colors['app-error-text'] as string) ||
        (colors['app-danger-text'] as string) ||
        '#EF4444',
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

    sectionTitle: {
      marginTop: margin.xl,
      fontSize: typography.fontSize.lg,
      fontWeight: typography.fontWeight.medium,
      color: colors['app-text-primary'] || '#000',
      marginBottom: margin.sm,
    },

    expandCard: {
      marginTop: margin.md,
      width: '100%',
      borderRadius: borderRadius.lg,
      borderWidth: 0.8,
      borderColor: colors['app-border-subtle'] || '#63636399',
      backgroundColor: colors['app-bg-paper'] || '#FFFFFF',
      padding: paddingTokens.md,
    },
    expandHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      columnGap: 12,
    },
    expandTitle: {
      fontSize: typography.fontSize.base,
      fontWeight: typography.fontWeight.medium,
      color: colors['app-text-primary'] || '#000',
    },
    expandArrowWrap: {
      width: 24,
      height: 24,
      alignItems: 'center',
      justifyContent: 'center',
    },
    expandBodyText: {
      marginTop: margin.md,
      fontSize: typography.fontSize.base,
      fontWeight: typography.fontWeight.medium,
      lineHeight: 18,
      color: colors['app-text-primary'] || '#333',
    },

    pressed: { opacity: 0.85 },

    bottomBar: {
      backgroundColor: colors['app-bg-paper'] || '#FFFFFF',
      borderTopWidth: 1,
      borderTopColor: colors['app-border-subtle'] || '#E5E7EB',
      paddingHorizontal: paddingTokens.xl,
      paddingTop: paddingTokens.md,
      flexDirection: 'row',
      alignItems: 'center',
      columnGap: 12,
    },
    listBtn: {
      width: 72,
      height: 55,
      borderWidth: 0.8,
      borderColor: colors['app-text-primary'] || '#151515',
      borderRadius: borderRadius.md,
      borderTopLeftRadius: 100,
      borderBottomLeftRadius: 100,
      padding: 10,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors['app-bg-paper'] || '#FFFFFF',
    },
    addBtn: {
      flex: 1,
      height: 55,
      padding: 10,
      borderRadius: borderRadius.md,
      borderTopRightRadius: 100,
      borderBottomRightRadius: 100,
      backgroundColor: colors['app-primary'] || '#00012B',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      columnGap: 12,
    },
    addBtnText: {
      fontSize: typography.fontSize.lg,
      fontWeight: typography.fontWeight.medium,
      color: '#FFFFFF',
    },

    recommendedGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
    },
    gridItem: { width: '50%' },

    recentRow: {
      paddingVertical: 6,
      columnGap: 12,
      paddingRight: 6,
    },
    recentItem: {
      width: 220,
    },

    sheetList: {
      paddingTop: 6,
      paddingBottom: 10,
      rowGap: 14,
      alignItems: 'center',
    },

    addressCard: {
      width: '99%',
      minHeight: 86,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: 16,
      paddingHorizontal: 16,
      gap: 12,
      backgroundColor: colors['app-bg-paper'] || '#FFFFFF',
      borderRadius: borderRadius.xl,
      ...Platform.select({
        ios: {
          shadowColor: colors.foreground || '#000',
          shadowOffset: { width: 0, height: 0 },
          shadowOpacity: 0.1,
          shadowRadius: 6,
        },
        android: { elevation: 3 },
      }),
    },

    addressLeft: {
      flexDirection: 'row',
      alignItems: 'center',
      columnGap: 12,
      flex: 1,
      minWidth: 0,
    },

    addressTextWrap: {
      flex: 1,
      minWidth: 0,
      rowGap: 8,
    },

    addressTitle: {
      fontSize: typography.fontSize.base,
      fontWeight: typography.fontWeight.semibold,
      color: colors['app-text-primary'] || '#000',
    },

    addressSubText: {
      fontSize: typography.fontSize.sm,
      fontWeight: typography.fontWeight.medium,
      color: colors['app-text-muted'] || '#6B6B6B',
    },

    selectorWrap: {
      width: 28,
      alignItems: 'flex-end',
      justifyContent: 'center',
    },

    selectorOuterUnselected: {
      width: 22,
      height: 22,
      borderRadius: 11,
      backgroundColor: colors['app-bg-paper'] || '#FFFFFF',
      borderWidth: 1,
      borderColor: colors['app-border-subtle'] || '#979797',
    },

    selectorOuterSelected: {
      width: 22,
      height: 22,
      borderRadius: 11,
      backgroundColor: colors['app-primary'] || '#00012B',
      borderWidth: 1,
      borderColor: colors['app-border-subtle'] || '#979797',
      alignItems: 'center',
      justifyContent: 'center',
    },

    selectorInnerRing: {
      width: 20,
      height: 20,
      borderRadius: 19,
      borderWidth: 4,
      borderColor: colors['app-bg-paper'] || '#FFFFFF',
    },

    addNewRowBtn: {
      marginTop: margin.md,
      width: '99%',
      height: 56,
      borderRadius: borderRadius.xl,
      backgroundColor: (colors['app-primary-soft'] as string) || '#00012B1A',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      columnGap: 10,
    },
    addNewRowText: {
      fontSize: typography.fontSize.base,
      fontWeight: typography.fontWeight.semibold,
      color: colors['app-primary'] || '#00012B',
    },
  });
