import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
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

// ✅ Known-key storage APIs ONLY (no custom keys)
import { getLocalJsonValue, setLocalValue } from '@/src/services/storage';
import { logger } from 'react-native-reanimated/lib/typescript/common';
import { Logger } from '@glen-raven/shared';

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

/* -------------------------------------------------------------------------- */
/* Recently Viewed (Known Key)                                                */
/* -------------------------------------------------------------------------- */

const RECENTLY_VIEWED_KEY = 'recentlyViewedProducts';
const RECENTLY_VIEWED_MAX = 5;

const isValidProductItem = (x: any): x is ProductItem => {
  return (
    !!x &&
    typeof x === 'object' &&
    typeof x.id === 'string' &&
    typeof x.title === 'string' &&
    typeof x.price === 'string' &&
    typeof x.imageUrl === 'string'
  );
};

const normalizeId = (id: string) => id.trim();

async function readRecentlyViewed(): Promise<ProductItem[]> {
  try {
    const stored = await getLocalJsonValue<ProductItem[]>(RECENTLY_VIEWED_KEY);
    if (!Array.isArray(stored)) return [];
    return stored.filter(isValidProductItem);
  } catch {
    return [];
  }
}

async function upsertRecentlyViewed(item: ProductItem): Promise<ProductItem[]> {
  try {
    const current = await readRecentlyViewed();
    const next = [
      item,
      ...current.filter(p => normalizeId(p.id) !== normalizeId(item.id)),
    ].slice(0, RECENTLY_VIEWED_MAX);
   Logger.info('')
    await setLocalValue(RECENTLY_VIEWED_KEY, next);
    return next;
  } catch {
    return [];
  }
}

/* -------------------------------------------------------------------------- */
/* ShippingAddress API (simple controller-side fetch)                          */
/* If you already have a shared hook/service, replace this block with it.      */
/* -------------------------------------------------------------------------- */

type ShippingAddrApiItem = {
  addressId?: string | number;
  address1?: string;
  address2?: string;
  address3?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  country?: string;
  countryDisplayName?: string;
  phone1?: string;
  email1?: string;
  firstName?: string;
  lastName?: string;
  organizationName?: string;
  primary?: string | number;
  status?: string;
  addressType?: string;
};

type ShippingAddressApiResponse = {
  entitledOrganizations?: any[];
  accountCheck?: boolean;

  contactInfo?: ShippingAddrApiItem;
  addressBook?: ShippingAddrApiItem[];
};

const DEV_SHIPPING_ADDRESS_URL =
  'https://aekyam-gr-qa-api-gw.acuverinnovation.com/grdev/mobile/ShippingAddress';

function toAddAddressDataFromApi(a: ShippingAddrApiItem): AddAddressData {
  return {
    companyName: a.organizationName || '',
    firstName: a.firstName || '',
    lastName: a.lastName || '',
    phoneNo: a.phone1 || '',
    emailAddress: a.email1 || '',
    countryRegion: a.countryDisplayName || a.country || '',
    streetAddress: a.address1 || '',
    addressLine1: a.address2 || '',
    city: a.city || '',
    state: a.state || '',
    zipPostalCode: a.zipCode || '',
  };
}

function parseShippingAddressToItems(resp: any): AddressItem[] {
  const r = (resp || {}) as ShippingAddressApiResponse;

  const raw: ShippingAddrApiItem[] = [];

  if (r?.contactInfo && (r.contactInfo as any).addressId) {
    raw.push(r.contactInfo);
  }

  if (Array.isArray(r?.addressBook)) {
    raw.push(...r.addressBook.filter(Boolean));
  }

  // If response is the small "entitledOrganizations" response, raw will be empty -> show Add icon.
  const seen = new Set<string>();
  const items: AddressItem[] = [];

  for (const a of raw) {
    const addrId = a?.addressId;
    if (addrId === null || addrId === undefined) continue;

    const id = String(addrId).trim();
    if (!id || seen.has(id)) continue;
    seen.add(id);

    const data = toAddAddressDataFromApi(a);
    const label = toLabel(data) || (data.companyName ? data.companyName : `Address ${id}`);

    items.push({
      id,
      label,
      data,
    });
  }

  return items;
}

function pickPrimaryAddressId(items: AddressItem[], resp: any): string | null {
  const r = (resp || {}) as ShippingAddressApiResponse;

  // Try to find primary from raw api shape (addressBook/contactInfo)
  const apiList: ShippingAddrApiItem[] = [];
  if (r?.contactInfo && (r.contactInfo as any).addressId) apiList.push(r.contactInfo);
  if (Array.isArray(r?.addressBook)) apiList.push(...r.addressBook.filter(Boolean));

  const primaryApi = apiList.find(a => String(a?.primary ?? '') === '1' && a?.addressId != null);
  if (primaryApi?.addressId != null) {
    const id = String(primaryApi.addressId).trim();
    if (items.some(it => it.id === id)) return id;
  }

  return items[0]?.id ?? null;
}

export default function ProductDetailsScreen() {
  const [data, setData] = useState<ProductDetailsData | null>(null);

  const [selectedIndex, setSelectedIndex] = useState(0);

  const [mode, setMode] = useState<PurchaseMode>('quantity');
  const [qtyYards, setQtyYards] = useState('3');
  const [sampleQty, setSampleQty] = useState('2');

  const [activeView, setActiveView] = useState<ActiveSubview>('details');

  // ✅ Shipping address state (from API)
  const [isAddressLoading, setIsAddressLoading] = useState(true);
  const [addresses, setAddresses] = useState<AddressItem[]>([]);
  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(null);
  const [isAddressSheetOpen, setIsAddressSheetOpen] = useState(false);

  // Optional "Add New Address" local form (until backend add-address is wired)
  const [draftAddress, setDraftAddress] = useState<AddAddressData | null>(null);

  // ✅ Recently viewed from local storage (known key)
  const [recentlyViewed, setRecentlyViewed] = useState<ProductItem[]>([]);
  const didStoreViewedRef = useRef(false);

  // ✅ API response stored (debug)
  const [productRecommendationsApiResponse, setProductRecommendationsApiResponse] =
    useState<any>(null);

  const { refetch: refetchProductRecommendations } = useProductRecommendations({
    autoFetch: false,
  });

  const { addToCart: addToCartApi } = useAddToCart();

  // Initial dummy data (unchanged)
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
      recentlyViewed: [],
    });

    setSelectedIndex(0);
    setMode('quantity');
    setQtyYards('3');
    setSampleQty('2');
    setActiveView('details');

    // reset per mount
    setIsAddressSheetOpen(false);
    didStoreViewedRef.current = false;
  }, []);

  // ✅ 1) Hydrate recently viewed from local storage on mount
  useEffect(() => {
    let mounted = true;
    (async () => {
      const items = await readRecentlyViewed();
      if (!mounted) return;
      setRecentlyViewed(items);
    })();
    return () => {
      mounted = false;
    };
  }, []);

  // ✅ 2) Store “currently viewed product” once per mount (using dummy PDP data for now)
  useEffect(() => {
    let mounted = true;

    (async () => {
      if (didStoreViewedRef.current) return;
      if (!data?.productIdLabel) return;

      didStoreViewedRef.current = true;

      const viewed: ProductItem = {
        id: data.productIdLabel,
        title: data.title || 'Product',
        price: data.priceRange || '',
        imageUrl: data.images?.[0] || '',
      };

      const next = await upsertRecentlyViewed(viewed);
      if (!mounted) return;
      setRecentlyViewed(next);
    })();

    return () => {
      mounted = false;
    };
  }, [data?.productIdLabel, data?.title, data?.priceRange, data?.images]);

  // ✅ 3) ShippingAddress API call on screen load (show spinner inside delivery card)
  useEffect(() => {
    let mounted = true;

    (async () => {
      try {
        setIsAddressLoading(true);

        const res = await fetch(DEV_SHIPPING_ADDRESS_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({}),
        });

        const json = await res.json();

        if (!mounted) return;

        const items = parseShippingAddressToItems(json);
        setAddresses(items);

        const primaryId = items.length ? pickPrimaryAddressId(items, json) : null;
        setSelectedAddressId(primaryId);

        setIsAddressLoading(false);
      } catch {
        if (!mounted) return;
        setAddresses([]);
        setSelectedAddressId(null);
        setIsAddressLoading(false);
      }
    })();

    return () => {
      mounted = false;
    };
  }, []);

  // ✅ Product recommendations (unchanged)
  useEffect(() => {
    let mounted = true;

    (async () => {
      try {
        const res = await refetchProductRecommendations();
        if (!mounted) return;

        setProductRecommendationsApiResponse(res);

        const mapped = mapRecommendationsToProductItems(res);
        if (mapped?.length) {
          setData(prev => (prev ? { ...prev, youMayAlsoLike: mapped } : prev));
        }
      } catch {
        // ignore for now
      }
    })();

    return () => {
      mounted = false;
    };
  }, [refetchProductRecommendations]);

  const onSelectImage = useCallback((idx: number) => setSelectedIndex(idx), []);

  const onShare = useCallback(() => {
    // keep your logger / console here if needed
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

  // Add Address flow (local draft for now)
  const onAddAddress = useCallback(() => {
    setDraftAddress(null);
    setActiveView('addAddress');
  }, []);

  const onBackFromAddAddress = useCallback(() => {
    setActiveView('details');
  }, []);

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

    setAddresses(prev => [newItem, ...prev]);
    setSelectedAddressId(newId);
    setActiveView('details');
  }, [draftAddress]);

  const onOpenAddressSheet = useCallback(() => {
    if (isAddressLoading) return;
    if (!addresses.length) return;
    setIsAddressSheetOpen(true);
  }, [addresses.length, isAddressLoading]);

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
    if (selectedAddress) {
      const a = selectedAddress.data;
      const line = [a.zipPostalCode?.trim(), a.city?.trim(), a.state?.trim()]
        .filter(Boolean)
        .join(', ');
      return line.length ? line : selectedAddress.label;
    }
    return data?.locationLabel ?? 'Add delivery address';
  }, [selectedAddress, data?.locationLabel]);

  const onAddToList = useCallback(() => {
    // later
  }, []);

  // AddToCart (unchanged)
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

    await addToCartApi(payload);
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

      // ✅ IMPORTANT: spinner behavior for shipping address API
      isAddressLoading,

      hasAddress: addresses.length > 0,
      locationLabel,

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
      recentlyViewed, // ✅ from local storage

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
    isAddressLoading,
    addresses,
    locationLabel,
    onOpenAddressSheet,
    onAddAddress,
    isAddressSheetOpen,
    selectedAddressId,
    onCloseAddressSheet,
    onSelectAddressFromSheet,
    onPressAddNewFromSheet,
    recentlyViewed,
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
