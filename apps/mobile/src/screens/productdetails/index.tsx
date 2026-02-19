import { useCallback, useEffect, useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import AddAddressView from './AddAddressView';
import ProductDetailsView, {
  type AddAddressData,
  type AddressItem,
  type ProductItem,
} from './ProductDetailsView';
import ProductImageView from './ProductImageView';

import { useProductRecommendations } from '@glen-raven/shared/hooks/products/useProductRecommendations';
import type {
  ProductRecommendationsResponse,
  BaseMarketingSpotActivityDataItem,
} from '@glen-raven/shared/types/product';

import { useAddToCart } from '@glen-raven/shared/hooks/cart/useAddToCart';
import type { AddToCartPayload } from '@glen-raven/shared/types/cart';

// ✅ NEW: Shipping Address hook + types
import { useShippingAddress } from '@glen-raven/shared/hooks/products/useShippingAddress';
import type {
  ShippingAddressResponse,
  ShippingAddressContactInfo,
} from '@glen-raven/shared/types/product/shippingAddress';

export type PriceBreakRow = {
  qtyLabel: string;
  priceLabel: string;
};

export type ProductDetailsData = {
  images: string[];
  productIdLabel: string;
  title: string;

  priceRange: string;
  unitLabel: string;

  discountLabel: string;
  originalPriceRange: string;
  originalUnitLabel: string;

  priceBreaks: PriceBreakRow[];

  locationLabel: string;
  estDeliveryValue: string;
  pickupAtValue: string;

  accordion: {
    description: string;
    infoGuide: string;
    specifications: string;
  };

  youMayAlsoLike: ProductItem[];
  recentlyViewed: ProductItem[];
};

export type PurchaseMode = 'quantity' | 'sample';
type ActiveSubview = 'details' | 'addAddress' | 'imageViewer';

const makeId = () => `addr_${Date.now()}_${Math.floor(Math.random() * 10000)}`;

const toLabel = (a: AddAddressData) => {
  const p1 = [a.streetAddress?.trim(), a.addressLine1?.trim()]
    .filter(Boolean)
    .join(', ');
  const p2 = [a.city?.trim(), a.state?.trim(), a.zipPostalCode?.trim()]
    .filter(Boolean)
    .join(', ');
  const p3 = a.countryRegion?.trim();
  return [p1, p2, p3].filter(Boolean).join(' • ');
};

const getOriginFromResourceId = (resourceId?: string) => {
  if (!resourceId) return '';
  try {
    return new URL(resourceId).origin;
  } catch {
    return '';
  }
};

const toAbsoluteImageUrl = (path?: string, origin?: string) => {
  if (!path) return '';
  if (/^https?:\/\//i.test(path)) return path;
  if (!origin) return path;
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${origin}${normalized}`;
};

const formatPrice = (price?: string, currency?: string) => {
  if (!price) return '';
  const cur = (currency || '').toUpperCase();
  if (cur === 'USD') return `$${price}`;
  if (cur) return `${cur} ${price}`;
  return price;
};

const mapRecommendationsToProductItems = (
  res: ProductRecommendationsResponse
): ProductItem[] => {
  const origin = getOriginFromResourceId(res?.resourceId);

  const activities: BaseMarketingSpotActivityDataItem[] =
    res?.MarketingSpotData?.flatMap(s => s?.baseMarketingSpotActivityData ?? []) ??
    [];

  return activities
    .filter(Boolean)
    .map((a, idx) => {
      const desc0 = a?.description?.[0];

      const title =
        desc0?.productName ||
        desc0?.shortDescription ||
        a?.baseMarketingSpotActivityName ||
        'Recommended Product';

      const rawId =
        (a?.productPartNumber ||
          a?.productId ||
          a?.baseMarketingSpotActivityID ||
          `${idx}`) + '';

      const id = `# ${rawId.trim()}`;

      const price = formatPrice(
        a?.standardPrice,
        a?.standardPriceCurrency || a?.listPriceCurrency
      );

      const imagePath = desc0?.fullImage || desc0?.thumbnail || '';
      const imageUrl = toAbsoluteImageUrl(imagePath, origin);

      return {
        id,
        title,
        price,
        imageUrl,
      };
    });
};

const normalizeStr = (v: any) => {
  if (v === null || v === undefined) return '';
  if (typeof v === 'string') return v;
  return String(v);
};

const buildApiAddressLabel = (a: ShippingAddressContactInfo) => {
  const line1 = normalizeStr(a.address1).trim();
  const line2 = normalizeStr(a.address2).trim();
  const city = normalizeStr(a.city).trim();
  const state = normalizeStr(a.state).trim();
  const zip = normalizeStr(a.zipCode).trim();
  const country = normalizeStr(a.countryDisplayName || a.country).trim();

  const p1 = [line1, line2].filter(Boolean).join(', ');
  const p2 = [city, state, zip].filter(Boolean).join(', ');
  return [p1, p2, country].filter(Boolean).join(' • ');
};

const mapShippingResponseToAddressItems = (
  res: ShippingAddressResponse | null
): AddressItem[] => {
  if (!res) return [];

  const list: ShippingAddressContactInfo[] = [];

  // Prefer addressBook if present
  if (Array.isArray(res.addressBook) && res.addressBook.length) {
    for (const item of res.addressBook) {
      if (!item || typeof item !== 'object') continue;
      const addressId = normalizeStr(item.addressId).trim();
      // ignore empty objects in the response dump
      const hasAnyAddress =
        normalizeStr(item.address1).trim() ||
        normalizeStr(item.city).trim() ||
        normalizeStr(item.zipCode).trim();
      if (!addressId && !hasAnyAddress) continue;
      list.push(item);
    }
  } else if (res.contactInfo && typeof res.contactInfo === 'object') {
    list.push(res.contactInfo);
  }

  // Deduplicate by addressId
  const seen = new Set<string>();
  const mapped: AddressItem[] = [];

  for (const a of list) {
    const idRaw = normalizeStr(a.addressId).trim();
    const id = idRaw || makeId();
    if (seen.has(id)) continue;
    seen.add(id);

    const data: AddAddressData = {
      companyName: normalizeStr(a.organizationName || a.nickName),
      firstName: normalizeStr(a.firstName),
      lastName: normalizeStr(a.lastName),
      phoneNo: normalizeStr(a.phone1 || a.mobilePhone1),
      emailAddress: normalizeStr(a.email1),
      countryRegion: normalizeStr(a.countryDisplayName || a.country),
      streetAddress: normalizeStr(a.address1),
      addressLine1: normalizeStr(a.address2),
      city: normalizeStr(a.city),
      state: normalizeStr(a.state || a.stateProvDisplayName),
      zipPostalCode: normalizeStr(a.zipCode),
    };

    mapped.push({
      id,
      data,
      label: buildApiAddressLabel(a) || toLabel(data) || 'Shipping Address',
    });
  }

  return mapped;
};

const pickPrimaryAddressId = (
  res: ShippingAddressResponse | null,
  mapped: AddressItem[]
) => {
  if (!res || !mapped.length) return null;

  const primaryFromApi =
    Array.isArray(res.addressBook) &&
    res.addressBook.find(a => normalizeStr(a?.primary).trim() === '1');

  if (primaryFromApi) {
    const pid = normalizeStr(primaryFromApi.addressId).trim();
    if (pid && mapped.some(m => m.id === pid)) return pid;
  }

  // fallback to first address
  return mapped[0]?.id ?? null;
};

export default function ProductDetailsScreen() {
  const [data, setData] = useState<ProductDetailsData | null>(null);

  const [selectedIndex, setSelectedIndex] = useState(0);

  const [mode, setMode] = useState<PurchaseMode>('quantity');
  const [qtyYards, setQtyYards] = useState('3');
  const [sampleQty, setSampleQty] = useState('2');

  const [activeView, setActiveView] = useState<ActiveSubview>('details');

  // ✅ addresses now sourced from API (still can append locally via AddAddressView for now)
  const [addresses, setAddresses] = useState<AddressItem[]>([]);
  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(
    null
  );

  const [draftAddress, setDraftAddress] = useState<AddAddressData | null>(null);

  const [isAddressSheetOpen, setIsAddressSheetOpen] = useState(false);

  // ✅ API response stored in controller (for other dev later)
  const [productRecommendationsApiResponse, setProductRecommendationsApiResponse] =
    useState<any>(null);

  // ✅ Shipping Address API response stored
  const [shippingAddressApiResponse, setShippingAddressApiResponse] =
    useState<any>(null);

  // ✅ Loading state for delivery card
  const [isShippingAddressLoading, setIsShippingAddressLoading] = useState(true);

  const { refetch: refetchProductRecommendations } = useProductRecommendations({
    autoFetch: false,
  });

  const { addToCart: addToCartApi } = useAddToCart();

  // ✅ NEW: Shipping Address hook
  const { refetch: refetchShippingAddress } = useShippingAddress({
    autoFetch: false,
  });

  useEffect(() => {
    const images = [
      'https://cdn.pixabay.com/photo/2023/01/24/21/59/material-7742102_1280.jpg',
      'https://cdn.pixabay.com/photo/2012/04/26/22/31/fabric-43354_1280.jpg',
      'http://cdn.pixabay.com/photo/2019/10/28/23/35/turquoise-4585903_1280.jpg',
      'http://cdn.pixabay.com/photo/2015/11/07/14/40/fabric-1031932_1280.jpg',
      'https://cdn.pixabay.com/photo/2017/10/29/21/41/texture-2900900_1280.jpg',
      'https://cdn.pixabay.com/photo/2015/11/07/14/40/fabric-1031932_1280.jpg',
    ];

    const youMayAlsoLike: ProductItem[] = [
      {
        id: '# 875618',
        title: 'Sunbrella® Awning / Marine 46" Canvas Navy 12345-0000',
        price: '$39.00 - $41.23 ',
        imageUrl: images[4],
        hasPlusBadge: true,
      },
      {
        id: '# 875619',
        title: 'Sunbrella® Awning / Marine 46" Stripe Coral 67890-0000',
        price: '$67.50 - $87.45',
        imageUrl: images[1],
        hasNewArrivalBadge: true,
      },
    ];

    const recentlyViewed: ProductItem[] = [
      {
        id: '# 875610',
        title: 'Sunbrella® Awning / Marine 46" Stone Grey 11111-0000',
        price: '$21.00 - $34.44',
        imageUrl: images[2],
      },
      {
        id: '# 875611',
        title: 'Sunbrella® Awning / Marine 46" Flame Red 22222-0000',
        price: '$31 - $45.00 ',
        imageUrl: images[3],
      },
    ];

    setData({
      images,
      productIdLabel: '# 875617',
      title: 'Sunbrella® Awning / Marine 46" Hogan Flame 14617-0000',

      priceRange: '$32.00 -$45.00',
      unitLabel: '/yard',

      discountLabel: '-20%',
      originalPriceRange: '$32.00 -$45.00',
      originalUnitLabel: '/yard',

      priceBreaks: [
        { qtyLabel: '1-4', priceLabel: '$47.57/yd' },
        { qtyLabel: '5-9', priceLabel: '$45.19/yd' },
        { qtyLabel: '10+', priceLabel: '$42.81/yd' },
      ],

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

      youMayAlsoLike,
      recentlyViewed,
    });

    setSelectedIndex(0);
    setMode('quantity');
    setQtyYards('3');
    setSampleQty('2');

    // Important: addresses will be set by API fetch below
    setAddresses([]);
    setSelectedAddressId(null);

    setDraftAddress(null);
    setActiveView('details');
    setIsAddressSheetOpen(false);

    // show loading spinner in delivery card initially
    setIsShippingAddressLoading(true);
  }, []);

  // ✅ Shipping Address: fetch on screen load
  useEffect(() => {
    let mounted = true;

    (async () => {
      try {
        if (!mounted) return;
        setIsShippingAddressLoading(true);

        const res = await refetchShippingAddress({});

        console.log('✅ ShippingAddress response:', res);

        if (!mounted) return;

        setShippingAddressApiResponse(res);

        const mapped = mapShippingResponseToAddressItems(res);
        setAddresses(mapped);

        const primaryId = pickPrimaryAddressId(res, mapped);
        setSelectedAddressId(primaryId);
      } catch (e: any) {
        console.log('❌ ShippingAddress error:', e);

        if (!mounted) return;

        // treat as no addresses
        setAddresses([]);
        setSelectedAddressId(null);
      } finally {
        if (mounted) setIsShippingAddressLoading(false);
      }
    })();

    return () => {
      mounted = false;
    };
  }, [refetchShippingAddress]);

  // ✅ Fetch product recommendations once & replace youMayAlsoLike
  useEffect(() => {
    let mounted = true;

    (async () => {
      try {
        const res = await refetchProductRecommendations();

        console.log('✅ ProductRecommendation response:', res);

        if (!mounted) return;

        setProductRecommendationsApiResponse(res);

        const mapped = mapRecommendationsToProductItems(res);
        if (mapped?.length) {
          setData(prev => (prev ? { ...prev, youMayAlsoLike: mapped } : prev));
        }
      } catch (e: any) {
        console.log('❌ ProductRecommendation error:', e);
      }
    })();

    return () => {
      mounted = false;
    };
  }, [refetchProductRecommendations]);

  const onSelectImage = useCallback((idx: number) => setSelectedIndex(idx), []);

  const onShare = useCallback(() => {
    console.log('Share pressed');
  }, []);

  const onChangeMode = useCallback((next: PurchaseMode) => setMode(next), []);
  const onChangeQtyYards = useCallback((next: string) => setQtyYards(next), []);
  const onChangeSampleQty = useCallback(
    (next: string) => setSampleQty(next),
    []
  );

  const onOpenImageViewer = useCallback(() => {
    if (!data?.images?.length) return;
    setActiveView('imageViewer');
  }, [data?.images?.length]);

  const onCloseImageViewer = useCallback(() => {
    setActiveView('details');
  }, []);

  const onChangeViewerIndex = useCallback((idx: number) => {
    setSelectedIndex(idx);
  }, []);

  const onAddAddress = useCallback(() => {
    setDraftAddress(null);
    setActiveView('addAddress');
  }, []);

  const onBackFromAddAddress = useCallback(() => {
    setActiveView('details');
  }, []);

  // NOTE: this is still local-only until Add Address API is integrated
  const onSubmitAddAddress = useCallback(() => {
    if (!draftAddress) {
      setActiveView('details');
      return;
    }

    const newId = makeId();
    const newItem: AddressItem = {
      id: newId,
      data: draftAddress,
      label: toLabel(draftAddress) || 'New Address',
    };

    setAddresses(prev => [...prev, newItem]);
    setSelectedAddressId(newId);

    setActiveView('details');
  }, [draftAddress]);

  const onOpenAddressSheet = useCallback(() => {
    if (!addresses.length) return;
    setIsAddressSheetOpen(true);
  }, [addresses.length]);

  const onCloseAddressSheet = useCallback(() => {
    setIsAddressSheetOpen(false);
  }, []);

  const onSelectAddressFromSheet = useCallback((id: string) => {
    setSelectedAddressId(id);
    setIsAddressSheetOpen(false);
  }, []);

  const onPressAddNewFromSheet = useCallback(() => {
    setIsAddressSheetOpen(false);
    setDraftAddress(null);
    setActiveView('addAddress');
  }, []);

  const selectedAddress = useMemo(() => {
    if (!selectedAddressId) return null;
    return addresses.find(a => a.id === selectedAddressId) ?? null;
  }, [addresses, selectedAddressId]);

  const locationLabel = useMemo(() => {
    if (isShippingAddressLoading) return 'Loading address...';

    if (selectedAddress) {
      const a = selectedAddress.data;
      const line = [a.zipPostalCode?.trim(), a.city?.trim(), a.state?.trim()]
        .filter(Boolean)
        .join(', ');
      return line.length ? line : selectedAddress.label;
    }
    return data?.locationLabel ?? 'Add delivery address';
  }, [selectedAddress, data?.locationLabel, isShippingAddressLoading]);

  const onAddToList = useCallback(() => console.log('Add to list pressed'), []);

  const onAddToCart = useCallback(async () => {
    const payload: AddToCartPayload = {
      orderItem: [
        {
          partNumber: '503104',
          quantity: '1',
        },
      ],
      WCTrustedToken:
        '98440%2CIvFvo%2B02BKcAaR0eSMpUGu2JoqNoyFU%2FNG%2FnxSw57N4%3D',
      WCToken:
        '98440%2Chtscj%2BBxliTJc976YIqI%2BcGhF%2BKwShh8uTqKVWDh39ltWR3ywWcM%2BIk%2Bz0AeCdWjb%2FOPGzVnqlUZN%2FECzJpKLTbQ7iXPSjOeyXFB24ALgTpWwaCkB1hPGPjysFF7wWD%2Fs%2FWLpLhqZxDiLBF6b1bLZkecsqd%2FdVIFTV06CaAY44tpRr54ZQ0TXj9VxwDqdGC320ORtaRerq%2BVM6BzvqiJ9w%2FwmorwUSoO%2B5tT0v%2BPVIOWwfJGW%2BbacL2xK6PZy5Xb',
    };

    try {
      console.log('🛒 AddToCart request payload:', payload);
      const res = await addToCartApi(payload);
      console.log('✅ AddToCart response:', res);
    } catch (e: any) {
      console.log('❌ AddToCart error:', e);
    }
  }, [addToCartApi]);

  const viewProps = useMemo(() => {
    return {
      images: data?.images ?? [],
      selectedIndex,
      onSelectImage,
      onOpenImageViewer,
      onShare,

      productId: data?.productIdLabel ?? '',
      title: data?.title ?? '',

      priceRange: data?.priceRange ?? '',
      unitLabel: data?.unitLabel ?? '',

      discountLabel: data?.discountLabel ?? '',
      originalPriceRange: data?.originalPriceRange ?? '',
      originalUnitLabel: data?.originalUnitLabel ?? '',

      priceBreaks: data?.priceBreaks ?? [],

      mode,
      onChangeMode,

      qtyYards,
      onChangeQtyYards,

      sampleQty,
      onChangeSampleQty,

      // ✅ addresses are now API-driven
      hasAddress: addresses.length > 0,
      locationLabel,

      // ✅ NEW: loading to show spinner in delivery card
      isShippingAddressLoading,

      onOpenAddressSheet,
      onAddAddress,

      isAddressSheetOpen,
      addresses,
      selectedAddressId,
      onCloseAddressSheet,
      onSelectAddressFromSheet,
      onPressAddNewFromSheet,

      estDeliveryValue: data?.estDeliveryValue ?? '',
      pickupAtValue: data?.pickupAtValue ?? '',

      accordion: data?.accordion ?? {
        description: '',
        infoGuide: '',
        specifications: '',
      },

      youMayAlsoLike: data?.youMayAlsoLike ?? [],
      recentlyViewed: data?.recentlyViewed ?? [],

      onAddToList,
      onAddToCart,
    };
  }, [
    data,
    selectedIndex,
    onSelectImage,
    onOpenImageViewer,
    onShare,
    mode,
    onChangeMode,
    qtyYards,
    onChangeQtyYards,
    sampleQty,
    onChangeSampleQty,
    addresses,
    locationLabel,
    isShippingAddressLoading,
    onOpenAddressSheet,
    onAddAddress,
    isAddressSheetOpen,
    selectedAddressId,
    onCloseAddressSheet,
    onSelectAddressFromSheet,
    onPressAddNewFromSheet,
    onAddToList,
    onAddToCart,
  ]);

  if (activeView === 'addAddress') {
    return (
      <AddAddressView
        address={draftAddress}
        onChange={setDraftAddress}
        onBack={onBackFromAddAddress}
        onSubmit={onSubmitAddAddress}
      />
    );
  }

  if (activeView === 'imageViewer') {
    return (
      <ProductImageView
        images={data?.images ?? []}
        startIndex={selectedIndex}
        onClose={onCloseImageViewer}
        onChangeIndex={onChangeViewerIndex}
      />
    );
  }

  return (
    <View style={styles.screen}>
      <ProductDetailsView {...viewProps} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
});
