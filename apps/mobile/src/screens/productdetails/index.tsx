import { useCallback, useEffect, useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Logger } from '@glen-raven/shared';

import AddAddressView from './AddAddressView';
import ProductDetailsView, {
  type AddAddressData,
  type AddressItem,
  type ProductItem,
} from './ProductDetailsView';
import ProductImageView from './ProductImageView';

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

export default function ProductDetailsScreen() {
  const [data, setData] = useState<ProductDetailsData | null>(null);

  const [selectedIndex, setSelectedIndex] = useState(0);

  const [mode, setMode] = useState<PurchaseMode>('quantity');
  const [qtyYards, setQtyYards] = useState('3');
  const [sampleQty, setSampleQty] = useState('2');

  const [activeView, setActiveView] = useState<ActiveSubview>('details');

  const [addresses, setAddresses] = useState<AddressItem[]>([]);
  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(
    null
  );

  const [draftAddress, setDraftAddress] = useState<AddAddressData | null>(null);

  const [isAddressSheetOpen, setIsAddressSheetOpen] = useState(false);

  const [demoSecondAdded, setDemoSecondAdded] = useState(false);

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

    setAddresses([]);
    setSelectedAddressId(null);
    setDraftAddress(null);
    setActiveView('details');
    setIsAddressSheetOpen(false);
    setDemoSecondAdded(false);
  }, []);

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

    setAddresses(prev => {
      const next = [...prev, newItem];

      if (!demoSecondAdded && prev.length === 0) {
        const demo: AddAddressData = {
          companyName: 'Demo Company LLC',
          firstName: 'John',
          lastName: 'Doe',
          phoneNo: '999-222-1111',
          emailAddress: 'demo@company.com',
          countryRegion: 'United States',
          streetAddress: '742 Evergreen Terrace',
          addressLine1: 'Suite 12',
          city: 'Springfield',
          state: 'IL',
          zipPostalCode: '62704',
        };

        const demoItem: AddressItem = {
          id: makeId(),
          data: demo,
          label: toLabel(demo) || 'Demo Address',
        };

        return [...next, demoItem];
      }

      return next;
    });

    setSelectedAddressId(newId);

    if (!demoSecondAdded) setDemoSecondAdded(true);

    setActiveView('details');
  }, [draftAddress, demoSecondAdded]);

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
    if (selectedAddress) {
      const a = selectedAddress.data;
      const line = [a.zipPostalCode?.trim(), a.city?.trim(), a.state?.trim()]
        .filter(Boolean)
        .join(', ');
      return line.length ? line : selectedAddress.label;
    }
    return data?.locationLabel ?? 'Add delivery address';
  }, [selectedAddress, data?.locationLabel]);

  const onAddToList = useCallback(() => Logger.debug('ProductDetails', 'Add to list pressed'), []);
  const onAddToCart = useCallback(() => Logger.debug('ProductDetails', 'Add to cart pressed'), []);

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
