// apps/mobile/src/screens/productdetails/index.tsx

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Logger } from '@glen-raven/shared';

import AddAddressView from './AddAddressView';
import ProductDetailsView, {
  type AddAddressData,
  type AddressItem,
  type ProductItem,
} from './ProductDetailsView';
import ProductImageView from './ProductImageView';

import { useProductRecommendations } from '@glen-raven/shared/hooks/products/useProductRecommendations';
import { useShippingAddress } from '@glen-raven/shared/hooks/products/useShippingAddress';

import { usePickUpAvailable } from '@glen-raven/shared/hooks/products/usePickUpAvailable';
import { useDeliveryEstimate } from '@glen-raven/shared/hooks/products/useDeliveryEstimate';

import type {
  ProductRecommendationsResponse,
  BaseMarketingSpotActivityDataItem,
  ShippingAddressResponse,
  ShippingAddressContactInfo,
  PickUpAvailablePayload,
  PickUpAvailableResponse,
  DeliveryEstimatePayload,
  DeliveryEstimateResponse,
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
    res?.MarketingSpotData?.flatMap(
      s => s?.baseMarketingSpotActivityData ?? []
    ) ?? [];

  return activities.filter(Boolean).map((a, idx) => {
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
    Logger.info('[PDP][RecentlyViewed] upsert');
    await setLocalValue(RECENTLY_VIEWED_KEY, next);
    return next;
  } catch {
    return [];
  }
}

/* -------------------------------------------------------------------------- */
/* ShippingAddress API (via Shared Hook + Shared Models)                       */
/* -------------------------------------------------------------------------- */

function toAddAddressDataFromApi(
  a: ShippingAddressContactInfo
): AddAddressData {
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

function parseShippingAddressToItems(
  resp: ShippingAddressResponse | null | undefined
): AddressItem[] {
  const r = (resp || {}) as ShippingAddressResponse;

  const raw: ShippingAddressContactInfo[] = [];

  if (r?.contactInfo && (r.contactInfo as any).addressId) {
    raw.push(r.contactInfo);
  }

  if (Array.isArray(r?.addressBook)) {
    raw.push(
      ...(r.addressBook as ShippingAddressContactInfo[]).filter(Boolean)
    );
  }

  // If response is the small "entitledOrganizations" response, raw will be empty -> show Add icon in UI.
  const seen = new Set<string>();
  const items: AddressItem[] = [];

  for (const a of raw) {
    const addrId = a?.addressId;
    if (addrId === null || addrId === undefined) continue;

    const id = String(addrId).trim();
    if (!id || seen.has(id)) continue;
    seen.add(id);

    const data = toAddAddressDataFromApi(a);
    const label =
      toLabel(data) || (data.companyName ? data.companyName : `Address ${id}`);

    items.push({
      id,
      label,
      data,
    });
  }

  return items;
}

function pickPrimaryAddressId(
  items: AddressItem[],
  resp: ShippingAddressResponse | null | undefined
): string | null {
  const r = (resp || {}) as ShippingAddressResponse;

  const apiList: ShippingAddressContactInfo[] = [];
  if (r?.contactInfo && (r.contactInfo as any).addressId)
    apiList.push(r.contactInfo);
  if (Array.isArray(r?.addressBook))
    apiList.push(
      ...(r.addressBook as ShippingAddressContactInfo[]).filter(Boolean)
    );

  const primaryApi = apiList.find(
    a =>
      String((a as any)?.primary ?? '') === '1' && (a as any)?.addressId != null
  );

  if ((primaryApi as any)?.addressId != null) {
    const id = String((primaryApi as any).addressId).trim();
    if (items.some(it => it.id === id)) return id;
  }

  return items[0]?.id ?? null;
}

function summarizeShippingResponse(
  resp: ShippingAddressResponse | null | undefined
) {
  const r = (resp || {}) as ShippingAddressResponse;

  const entitledCount = Array.isArray(r?.entitledOrganizations)
    ? r.entitledOrganizations.length
    : 0;

  const addressBookCount = Array.isArray(r?.addressBook)
    ? r.addressBook.length
    : 0;

  const contactAddressId =
    (r?.contactInfo as any)?.addressId != null
      ? String((r.contactInfo as any).addressId)
      : '';

  return {
    entitledOrganizations: entitledCount,
    accountCheck: (r as any)?.accountCheck,
    hasContactInfo: !!r?.contactInfo,
    contactInfoAddressId: contactAddressId,
    addressBookCount,
  };
}

/* -------------------------------------------------------------------------- */
/* Pickup Available + Delivery Estimate helpers                                */
/* -------------------------------------------------------------------------- */

const asArray = <T,>(x: T | T[] | undefined | null): T[] => {
  if (!x) return [];
  return Array.isArray(x) ? x : [x];
};

const toNum = (v?: string) => {
  const n = Number.parseFloat(String(v ?? '').trim());
  return Number.isFinite(n) ? n : 0;
};

function parsePickUpAvailability(
  resp: PickUpAvailableResponse | null | undefined
) {
  const item =
    resp?.MultiApi?.API?.Output?.Promise?.InventorySupplies?.Items?.Item ??
    null;

  const nodes = asArray(item?.Nodes?.Node);
  let totalQty = 0;
  let bestNode: string | null = null;
  let bestQty = 0;

  for (const n of nodes) {
    const nodeCode = (n as any)?.Node ? String((n as any).Node) : '';
    const supplies = asArray((n as any)?.Supplies?.Supply);

    const nodeQty = supplies.reduce(
      (sum, s) => sum + toNum((s as any)?.AvailableQuantity),
      0
    );

    totalQty += nodeQty;

    if (nodeQty > bestQty) {
      bestQty = nodeQty;
      bestNode = nodeCode || bestNode;
    }
  }

  return { totalQty, bestNode, bestQty };
}

function parseExpectedArrival(
  resp: DeliveryEstimateResponse | null | undefined
) {
  const cs = resp?.Order?.CarrierServices?.CarrierService;
  const first = asArray(cs)[0] as any;

  const expected = first?.ExpectedArrivalDate
    ? String(first.ExpectedArrivalDate)
    : '';
  const charge = first?.ChargeAmount ? String(first.ChargeAmount) : '';

  return { expectedArrivalDate: expected, chargeAmount: charge };
}

function formatMmDdYyyy(input: string) {
  // expects "02/16/2026"
  const s = (input || '').trim();
  const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(s);
  if (!m) return s;

  const mm = Number(m[1]);
  const dd = Number(m[2]);
  const yyyy = Number(m[3]);

  const monthNames = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
  ];

  const mon = monthNames[Math.min(Math.max(mm - 1, 0), 11)];
  if (!mon || !dd || !yyyy) return s;

  return `${mon} ${dd}, ${yyyy}`;
}

export default function ProductDetailsScreen() {
  const [data, setData] = useState<ProductDetailsData | null>(null);

  const [selectedIndex, setSelectedIndex] = useState(0);

  const [mode, setMode] = useState<PurchaseMode>('quantity');
  const [qtyYards, setQtyYards] = useState('3');
  const [sampleQty, setSampleQty] = useState('2');

  const [activeView, setActiveView] = useState<ActiveSubview>('details');

  // ✅ Shipping address state (from API)
  const [addresses, setAddresses] = useState<AddressItem[]>([]);
  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(
    null
  );
  const [isAddressSheetOpen, setIsAddressSheetOpen] = useState(false);

  // Optional "Add New Address" local form (until backend add-address is wired)
  const [draftAddress, setDraftAddress] = useState<AddAddressData | null>(null);

  // ✅ Recently viewed from local storage (known key)
  const [recentlyViewed, setRecentlyViewed] = useState<ProductItem[]>([]);
  const didStoreViewedRef = useRef(false);

  // ✅ API response stored (debug)
  const [
    productRecommendationsApiResponse,
    setProductRecommendationsApiResponse,
  ] = useState<any>(null);

  const { refetch: refetchProductRecommendations } = useProductRecommendations({
    autoFetch: false,
  });

  // ✅ Shipping Address hook (auto fetch on mount)
  const {
    data: shippingAddressApiResponse,
    isLoading: isAddressLoading,
    error: shippingAddressError,
  } = useShippingAddress({ autoFetch: true });

  // ✅ STATIC payloads for now (as requested)
  const pickUpPayload: PickUpAvailablePayload = useMemo(
    () => ({
      FlowName: 'FindInventoryEx',
      OrganizationCode: 'TV',
      AggregateSupplyOfNonRequestedTag: 'N',
      SourcingClassification: '03',
      Promise_ShipToAddress_State: 'Kentucky',
      Promise_ShipToAddress_ZipCode: '40040',
      LineId: 'physical_1',
      ItemID: '251073',
      ProductClass: 'A',
      RequiredQty: '1.0',
      UnitOfMeasure: 'EA',
      PromiseLine_ShipToAddress_State: 'Kentucky',
      PromiseLine_ShipToAddress_ZipCode: '40040',
    }),
    []
  );

  const deliveryEstimatePayload: DeliveryEstimatePayload = useMemo(
    () => ({
      Order: {
        SCAC: 'BWTI_FXRS.CAFE.GND',
        EnterpriseCode: 'TV',
        ReqShipDate: '02/13/2026',
        RateGroup: 'SHIPPER',
        ShipNode: '02',
        DateShop: 'true',
        OrderLines: {
          OrderLine: [
            {
              OrderedQty: '1',
              Item: {
                ItemID: '721732',
                UnitOfMeasure: 'YRD',
              },
              ItemDetails: {
                PrimaryInformation: {
                  UnitWidth: '8.25',
                  UnitLength: '63.0',
                  UnitHeight: '0.023',
                  UnitWeight: '1.0',
                  UnitWeightUOM: 'LBR',
                  SinglePack: '0',
                  StandardPack: '65',
                  CoreSize: '2.25',
                  CoreWeight: '2',
                },
                ClassificationCodes: {
                  PickingType: 'Fabric',
                },
              },
            },
          ],
        },
        PersonInfoShipTo: {
          City: 'BLANK',
          ZipCode: '06475-4210',
          State: 'CT',
          Country: 'US',
        },
      },
    }),
    []
  );

  const {
    data: pickUpAvailableApiResponse,
    isLoading: isPickUpLoading,
    error: pickUpError,
  } = usePickUpAvailable({ autoFetch: true, payload: pickUpPayload });

  const {
    data: deliveryEstimateApiResponse,
    isLoading: isDeliveryEstimateLoading,
    error: deliveryEstimateError,
  } = useDeliveryEstimate({
    autoFetch: true,
    payload: deliveryEstimatePayload,
  });

  const { addToCart: addToCartApi } = useAddToCart();

  // Initial dummy data (unchanged)
  useEffect(() => {
    Logger.info('[PDP] screen mounted');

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

    return () => {
      Logger.info('[PDP] screen unmounted');
    };
  }, []);

  // ✅ Logger: track loading transitions
  useEffect(() => {
    Logger.info(`[PDP][ShippingAddress] loading=${String(isAddressLoading)}`);
  }, [isAddressLoading]);

  useEffect(() => {
    Logger.info(
      `[PDP][DeliveryEstimate] loading=${String(isDeliveryEstimateLoading)}`
    );
  }, [isDeliveryEstimateLoading]);

  useEffect(() => {
    Logger.info(`[PDP][PickUpAvailable] loading=${String(isPickUpLoading)}`);
  }, [isPickUpLoading]);

  // ✅ 1) Hydrate recently viewed from local storage on mount
  useEffect(() => {
    let mounted = true;
    (async () => {
      const items = await readRecentlyViewed();
      if (!mounted) return;
      setRecentlyViewed(items);
      Logger.info(`[PDP][RecentlyViewed] loaded count=${items.length}`);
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
      Logger.info(`[PDP][RecentlyViewed] after upsert count=${next.length}`);
    })();

    return () => {
      mounted = false;
    };
  }, [data?.productIdLabel, data?.title, data?.priceRange, data?.images]);

  // ✅ 3) When ShippingAddress API responds, normalize -> AddressItem[] and pick default/primary
  useEffect(() => {
    if (!shippingAddressApiResponse) return;

    const summary = summarizeShippingResponse(shippingAddressApiResponse);
    Logger.info(
      `[PDP][ShippingAddress] response received: entitled=${summary.entitledOrganizations} addressBook=${summary.addressBookCount} contactInfo=${String(
        summary.hasContactInfo
      )} contactAddressId=${summary.contactInfoAddressId} accountCheck=${String(
        summary.accountCheck
      )}`
    );

    const items = parseShippingAddressToItems(shippingAddressApiResponse);
    Logger.info(
      `[PDP][ShippingAddress] parsed addresses count=${items.length}`
    );

    setAddresses(items);

    setSelectedAddressId(prevSelected => {
      // keep current selection if still valid after refresh
      if (prevSelected && items.some(it => it.id === prevSelected)) {
        Logger.info(
          `[PDP][ShippingAddress] keep selectedAddressId=${prevSelected}`
        );
        return prevSelected;
      }

      // otherwise pick primary/default/first
      const nextId = items.length
        ? pickPrimaryAddressId(items, shippingAddressApiResponse)
        : null;

      Logger.info(
        `[PDP][ShippingAddress] set selectedAddressId=${nextId ? nextId : 'null'}`
      );
      return nextId;
    });
  }, [shippingAddressApiResponse]);

  // If API errored and we have no data, keep UI safe (plus icon path)
  useEffect(() => {
    if (!shippingAddressApiResponse && shippingAddressError) {
      Logger.error(
        `[PDP][ShippingAddress] error: ${
          shippingAddressError instanceof Error
            ? shippingAddressError.message
            : String(shippingAddressError)
        }`
      );
      setAddresses([]);
      setSelectedAddressId(null);
    }
  }, [shippingAddressApiResponse, shippingAddressError]);

  // ✅ Pickup Available error log
  useEffect(() => {
    if (pickUpError) {
      Logger.error(
        `[PDP][PickUpAvailable] error: ${
          pickUpError instanceof Error
            ? pickUpError.message
            : String(pickUpError)
        }`
      );
    }
  }, [pickUpError]);

  // ✅ Delivery Estimate error log
  useEffect(() => {
    if (deliveryEstimateError) {
      Logger.error(
        `[PDP][DeliveryEstimate] error: ${
          deliveryEstimateError instanceof Error
            ? deliveryEstimateError.message
            : String(deliveryEstimateError)
        }`
      );
    }
  }, [deliveryEstimateError]);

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

        Logger.info(
          `[PDP][Recommendations] loaded count=${mapped?.length ?? 0}`
        );
      } catch (e: any) {
        Logger.warn(
          `[PDP][Recommendations] failed: ${
            e instanceof Error ? e.message : String(e)
          }`
        );
      }
    })();

    return () => {
      mounted = false;
    };
  }, [refetchProductRecommendations]);

  const onSelectImage = useCallback((idx: number) => setSelectedIndex(idx), []);

  const onShare = useCallback(() => {
    Logger.debug('ProductDetails', 'Share pressed');
  }, []);

  const onChangeMode = useCallback((next: PurchaseMode) => setMode(next), []);
  const onChangeQtyYards = useCallback((next: string) => setQtyYards(next), []);
  const onChangeSampleQty = useCallback(
    (next: string) => setSampleQty(next),
    []
  );

  const onOpenImageViewer = useCallback(() => {
    if (!data?.images?.length) return;
    Logger.info('[PDP] open image viewer');
    setActiveView('imageViewer');
  }, [data?.images?.length]);

  const onCloseImageViewer = useCallback(() => {
    Logger.info('[PDP] close image viewer');
    setActiveView('details');
  }, []);

  const onChangeViewerIndex = useCallback((idx: number) => {
    setSelectedIndex(idx);
  }, []);

  // Add Address flow (local draft for now)
  const onAddAddress = useCallback(() => {
    Logger.info(
      '[PDP][ShippingAddress] add address pressed (open add-address view)'
    );
    setDraftAddress(null);
    setActiveView('addAddress');
  }, []);

  const onBackFromAddAddress = useCallback(() => {
    Logger.info('[PDP][ShippingAddress] back from add-address view');
    setActiveView('details');
  }, []);

  const onSubmitAddAddress = useCallback(() => {
    if (!draftAddress) {
      Logger.warn(
        '[PDP][ShippingAddress] submit add-address without draftAddress'
      );
      setActiveView('details');
      return;
    }

    const newId = makeId();
    const newItem: AddressItem = {
      id: newId,
      data: draftAddress,
      label: toLabel(draftAddress) || 'New Address',
    };

    Logger.info(
      `[PDP][ShippingAddress] local add-address submitted. newId=${newId}`
    );

    setAddresses(prev => [newItem, ...prev]);
    setSelectedAddressId(newId);
    setActiveView('details');
  }, [draftAddress]);

  const onOpenAddressSheet = useCallback(() => {
    Logger.info(
      `[PDP][ShippingAddress] open sheet requested. loading=${String(
        isAddressLoading
      )} addresses=${addresses.length}`
    );

    if (isAddressLoading) return;
    if (!addresses.length) return;
    setIsAddressSheetOpen(true);
  }, [addresses.length, isAddressLoading]);

  const onCloseAddressSheet = useCallback(() => {
    Logger.info('[PDP][ShippingAddress] close sheet');
    setIsAddressSheetOpen(false);
  }, []);

  const onSelectAddressFromSheet = useCallback((id: string) => {
    Logger.info(`[PDP][ShippingAddress] select address from sheet id=${id}`);
    setSelectedAddressId(id);
    setIsAddressSheetOpen(false);
  }, []);

  const onPressAddNewFromSheet = useCallback(() => {
    Logger.info(
      '[PDP][ShippingAddress] add new from sheet (open add-address view)'
    );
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

  // ✅ Derive Pickup + Delivery strings for UI (no other logic changes)
  const pickUpDerived = useMemo(() => {
    if (isPickUpLoading) {
      return {
        pickupStockLabel: 'Checking',
        pickupAtValue: data?.pickupAtValue ?? '',
      };
    }

    const parsed = parsePickUpAvailability(pickUpAvailableApiResponse);
    const isAvailable = parsed.totalQty > 0;

    const pickupAtValue = isAvailable
      ? `Node ${parsed.bestNode ?? ''} • Qty ${parsed.bestQty}`
      : 'Not Available';

    return {
      pickupStockLabel: isAvailable ? 'In Stock' : 'Out of Stock',
      pickupAtValue,
    };
  }, [isPickUpLoading, pickUpAvailableApiResponse, data?.pickupAtValue]);

  const deliveryDerived = useMemo(() => {
    if (isDeliveryEstimateLoading) {
      return {
        deliveryStockLabel: 'Checking',
        estDeliveryValue: data?.estDeliveryValue ?? '',
      };
    }

    const parsed = parseExpectedArrival(deliveryEstimateApiResponse);
    const hasDate = !!parsed.expectedArrivalDate;

    return {
      deliveryStockLabel: hasDate ? 'In Stock' : 'Out of Stock',
      estDeliveryValue: hasDate
        ? formatMmDdYyyy(parsed.expectedArrivalDate)
        : (data?.estDeliveryValue ?? ''),
    };
  }, [
    isDeliveryEstimateLoading,
    deliveryEstimateApiResponse,
    data?.estDeliveryValue,
  ]);

  const combinedDeliveryCardLoading =
    isAddressLoading || isDeliveryEstimateLoading;

  const onAddToList = useCallback(() => {
    Logger.info('[PDP] add to list pressed');
  }, []);

  // AddToCart (unchanged)
  const onAddToCart = useCallback(async () => {
    Logger.info('[PDP] add to cart pressed');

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

      // ✅ IMPORTANT: spinner behavior for delivery card = shipping + estimate
      isAddressLoading: combinedDeliveryCardLoading,

      // ✅ pickup loader for pickup card
      isPickupLoading: isPickUpLoading,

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

      // ✅ API-driven values
      deliveryStockLabel: deliveryDerived.deliveryStockLabel,
      pickupStockLabel: pickUpDerived.pickupStockLabel,

      estDeliveryValue: deliveryDerived.estDeliveryValue,
      pickupAtValue: pickUpDerived.pickupAtValue,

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
    combinedDeliveryCardLoading,
    isPickUpLoading,
    addresses,
    locationLabel,
    onOpenAddressSheet,
    onAddAddress,
    isAddressSheetOpen,
    selectedAddressId,
    onCloseAddressSheet,
    onSelectAddressFromSheet,
    onPressAddNewFromSheet,
    deliveryDerived.deliveryStockLabel,
    deliveryDerived.estDeliveryValue,
    pickUpDerived.pickupStockLabel,
    pickUpDerived.pickupAtValue,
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
