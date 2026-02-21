/**
 * Static mock data for Shop Product screens.
 * Structure is API-ready: replace with API calls (e.g. getShopCategories, getFeaturedDeals, getBoughtFrequently) later.
 */

export interface ShopCategory {
  id: string;
  title: string;
  image: number | { uri: string };
  route?: string;
}

export interface FeaturedDealWide {
  id: string;
  title: string;
  subtitle?: string;
  image: number | { uri: string };
  ctaText: string;
}

export interface FeaturedDealSmall {
  id: string;
  title: string;
  subtitle?: string;
  badgeText: string;
  /** CTA button background (e.g. '#e07a7a' salmon, '#8b2942' maroon) */
  ctaBackgroundColor?: string;
  image: number | { uri: string };
}

export interface BoughtFrequentlyProduct {
  id: string;
  title: string;
  image: number | { uri: string };
}

export interface ShopProductCard {
  id: string;
  title: string;
  price: string;
  image: number | { uri: string };
  hasPlusBadge?: boolean;
  hasNewBadge?: boolean;
  offer?: string;
}

export interface FilterOption {
  id: string;
  label: string;
}

/** Main 2x2 shop-by-market categories */
export const MOCK_SHOP_CATEGORIES: ShopCategory[] = [
  {
    id: 'fabric',
    title: 'Fabric',
    image: require('@/assets/images/shop_product_01img.jpg'),
    route: '/materialproduct',
  },
  {
    id: 'trim-cord',
    title: 'Trim and Cord',
    image: require('@/assets/images/shop_product_02img.jpg'),
    route: '/materialproduct',
  },
  {
    id: 'hardware',
    title: 'Hardware',
    image: require('@/assets/images/shop_product_03img.jpg'),
    route: '/materialproduct',
  },
  {
    id: 'clean-protect',
    title: 'Clean, Protect, Adhere',
    image: require('@/assets/images/shop_product_04img.jpg'),
    route: '/materialproduct',
  },
];

/** Featured Deals: one wide banner */
export const MOCK_FEATURED_DEAL_WIDE: FeaturedDealWide = {
  id: 'featured-wide-1',
  title: 'New Fabric Available',
  subtitle: 'Explore the vibrant colors and durable material',
  image: require('@/assets/images/shop_product_05img.jpg'),
  ctaText: 'Explore Now',
};

/** Featured Deals: two smaller cards (white = white btn + pink text, filled = pink btn + white text) */
export const MOCK_FEATURED_DEALS_SMALL: (FeaturedDealSmall & {
  ctaVariant?: 'white' | 'filled';
})[] = [
  {
    id: 'deal-1',
    title: 'Select Hardware',
    subtitle: 'Great Deals',
    badgeText: 'Upto 30% OFF',
    ctaVariant: 'white',
    ctaBackgroundColor: '#C1405D',
    image: require('@/assets/images/shop_product_03img.jpg'),
  },
  {
    id: 'deal-2',
    title: 'Marine Vinyls',
    subtitle: 'Find the best here',
    badgeText: 'Trivantage Plus',
    ctaVariant: 'filled',
    ctaBackgroundColor: '#C1405D',
    image: require('@/assets/images/shop_product_04img.jpg'),
  },
];

/** Bought Frequently: horizontal list */
export const MOCK_BOUGHT_FREQUENTLY: BoughtFrequentlyProduct[] = [
  {
    id: '#603125',
    title: 'Sunbrella wining Black fabric',
    image: {
      uri: 'https://cdn.pixabay.com/photo/2016/10/17/13/51/navy-blue-1747663_1280.jpg',
    },
  },
  {
    id: '#603126',
    title: 'Sunbrella Marine name',
    image: {
      uri: 'https://cdn.pixabay.com/photo/2016/10/17/13/53/velvet-1747666_1280.jpg',
    },
  },
  {
    id: '#603127',
    title: 'Equate Cashmere',
    image: {
      uri: 'https://cdn.pixabay.com/photo/2016/10/17/13/51/navy-blue-1747663_1280.jpg',
    },
  },
  {
    id: '#603128',
    title: 'Marine 46"',
    image: {
      uri: 'https://cdn.pixabay.com/photo/2017/08/21/22/30/red-2667172_1280.jpg',
    },
  },
  {
    id: '#603129',
    title: 'Sunbrella awning',
    image: {
      uri: 'https://cdn.pixabay.com/photo/2016/10/17/13/53/velvet-1747666_1280.jpg',
    },
  },
];

/** Featured Fabrics / Shop by Products grid */
export const MOCK_FEATURED_PRODUCTS: ShopProductCard[] = [
  {
    id: '#603125',
    title: 'Sunbrella Awning / Marine 46" Equate Cashmere 4709-0000',
    price: '$1,000 - $1,000',
    image: {
      uri: 'https://cdn.pixabay.com/photo/2016/10/17/13/51/navy-blue-1747663_1280.jpg',
    },
    hasNewBadge: true,
    offer: '56% off',
  },
  {
    id: '#603126',
    title: 'Sunbrella Awning / Marine 46" Equate Cashmere 4709-0000',
    price: '$17.24 - $19.03',
    image: {
      uri: 'https://cdn.pixabay.com/photo/2016/10/17/13/53/velvet-1747666_1280.jpg',
    },
    hasPlusBadge: true,
  },
  {
    id: '#603127',
    title: 'Sunbrella Awning / Marine 46" Equate Cashmere 4709-0000',
    price: '$17.24 - $19.03',
    image: {
      uri: 'https://cdn.pixabay.com/photo/2016/10/17/13/51/navy-blue-1747663_1280.jpg',
    },
    hasNewBadge: true,
  },
  {
    id: '#603128',
    title: 'Sunbrella Awning / Marine 46" Equate Cashmere 4709-0000',
    price: '$17.24 - $19.03',
    image: {
      uri: 'https://cdn.pixabay.com/photo/2017/08/21/22/30/red-2667172_1280.jpg',
    },
  },
  {
    id: '#603129',
    title: 'Sunbrella Awning / Marine 46" Equate Cashmere 4709-0000',
    price: '$1,000 - $1,000',
    image: {
      uri: 'https://cdn.pixabay.com/photo/2016/10/17/13/53/velvet-1747666_1280.jpg',
    },
    hasPlusBadge: true,
  },
  {
    id: '#603130',
    title: 'Sunbrella Awning / Marine 46" Equate Cashmere 4709-0000',
    price: '$17.24 - $19.03',
    image: {
      uri: 'https://cdn.pixabay.com/photo/2016/10/17/13/51/navy-blue-1747663_1280.jpg',
    },
    hasNewBadge: true,
    offer: '56% off',
  },
];

/** Filter chips (Shop by Products) */
export const MOCK_FILTER_CHIPS = [
  { id: 'all', label: 'All' },
  { id: 'fabric', label: 'Fabric' },
  { id: 'hardware', label: 'Hardware' },
  { id: 'trim-cord', label: 'Trim & Cord' },
  { id: 'clean-protect', label: 'Clean, Protect, Adhere' },
];

/** Filter By modal: brands */
export const MOCK_FILTER_BRANDS = [
  'Sunbrella',
  'phifer',
  'DOT',
  'YKK',
  'Serge Ferrari',
  'Rollease',
];

/** Filter By modal: Trivantage Plus discount options */
export const MOCK_FILTER_DISCOUNTS = ['10% OFF', '15% OFF', '5% OFF'];
