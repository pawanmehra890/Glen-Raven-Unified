import { Header } from '@/src/components/ui/Header';
import { useTheme, useResponsive } from '@glen-raven/ui/themes';
import { Filter } from '@/assets/icons';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  PixelRatio,
} from 'react-native';
import { useRouter, useLocalSearchParams, usePathname } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import ProductCard from '@/src/components/ui/ProductCard';
import FeaturedDealWideBanner from '@/src/screens/shopproduct/FeaturedDealWideBanner';
import FilterBySheet from '@/src/screens/shopproduct/FilterBySheet';
import { useState, useCallback } from 'react';
import { Logger, useAuthStore } from '@glen-raven/shared';
import { captureGuestContextAndNavigateToLogin } from '@/src/services/guestContext';
import type { ResponsiveTokens } from '@glen-raven/ui';

function rs(value: number, scale: number): number {
  return PixelRatio.roundToNearestPixel(value * scale);
}

/** Category with display count for Categories list */
export interface MaterialCategory {
  name: string;
  count: number;
}

/** Product card data for Featured Fabrics grid */
export interface MaterialProductItem {
  id: string;
  title: string;
  price: string;
  image: { uri: string };
  hasPlusBadge?: boolean;
  hasNewBadge?: boolean;
  offer?: string;
}

const MOCK_CATEGORIES: MaterialCategory[] = [
  { name: 'Upholstery Fabric', count: 805 },
  { name: 'Screen and Mesh Fabric', count: 761 },
  { name: 'Marine Fabric', count: 650 },
  { name: 'Awning Fabric', count: 569 },
  { name: 'Sling Fabric', count: 272 },
  { name: 'Special Purpose Fabric', count: 177 },
];

const MOCK_PROMO = {
  title: 'New Fabric Available',
  subtitle: 'Explore the vibrant colors and durable material',
  image: require('@/assets/images/shop_product_05img.jpg'),
  ctaText: 'Explore Now',
};

const MOCK_FEATURED_PRODUCTS: MaterialProductItem[] = [
  {
    id: '#603125',
    title: 'Sunbrella Awning / Marine 46" Equate Cashmere 4709-0000',
    price: '$1,000 - $1,000',
    image: {
      uri: 'https://cdn.pixabay.com/photo/2017/08/21/22/30/red-2667172_1280.jpg',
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
      uri: 'https://cdn.pixabay.com/photo/2020/06/04/17/20/fabric-5259680_1280.jpg',
    },
    hasNewBadge: true,
  },
  {
    id: '#603128',
    title: 'Sunbrella Awning / Marine 46" Equate Cashmere 4709-0000',
    price: '$17.24 - $19.03',
    image: {
      uri: 'https://cdn.pixabay.com/photo/2020/06/04/17/21/fabric-5259683_1280.jpg',
    },
    hasNewBadge: true,
  },
];

export default function MaterialProductScreen() {
  const params = useLocalSearchParams<{ title?: string }>();
  const router = useRouter();
  const pathname = usePathname();
  const { isGuest } = useAuthStore();
  const { colors, responsive } = useTheme();
  const { isTablet, suggestedColumns } = useResponsive();
  const scale = responsive?.scaleFactor ?? 1;
  const dynamicStyles = styles(colors, responsive, isTablet, scale);

  const screenTitle = params?.title ?? 'Fabric';
  const [categoriesExpanded, setCategoriesExpanded] = useState(true);
  const [filterSheetOpen, setFilterSheetOpen] = useState(false);

  const numColumns = Math.max(2, suggestedColumns);
  const gridItemWidthPercent = (100 - 2) / numColumns;
  const horizontalPadding = isTablet ? rs(24, scale) : rs(20, scale);

  const handleExploreNow = useCallback(() => {
    router.push({ pathname: '/fabricView', params: { title: 'New Fabric' } });
  }, [router]);

  const handleProductCardPress = useCallback(() => {
    if (isGuest) {
      captureGuestContextAndNavigateToLogin(
        {
          pathname: (pathname as string) ?? '/materialproduct',
          params: { title: screenTitle },
        },
        () => router.push('/login')
      );
      return;
    }
    // Logged-in: add to cart / list (extend as needed)
    Logger.debug('MaterialProduct', 'Add to cart/list', screenTitle);
  }, [isGuest, pathname, screenTitle, router]);

  const handleFilterPress = useCallback(() => {
    setFilterSheetOpen(true);
  }, []);

  const handleFilterApply = useCallback((filters: Record<string, unknown>) => {
    Logger.debug('MaterialProduct', 'Filters applied', filters);
    setFilterSheetOpen(false);
  }, []);

  const handleFilterClose = useCallback(() => {
    setFilterSheetOpen(false);
  }, []);

  return (
    <SafeAreaView style={dynamicStyles.safeArea} edges={['top']}>
      <Header title={screenTitle} onBack={() => router.back()} />
      <ScrollView
        style={dynamicStyles.scrollView}
        contentContainerStyle={dynamicStyles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Categories – collapsible card */}
        <View
          style={[
            dynamicStyles.section,
            { paddingHorizontal: horizontalPadding },
          ]}
        >
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => setCategoriesExpanded(e => !e)}
            style={dynamicStyles.categoriesCard}
          >
            <View style={dynamicStyles.categoriesHeader}>
              <Text style={dynamicStyles.categoriesTitle}>Categories</Text>
              <Ionicons
                name={categoriesExpanded ? 'chevron-up' : 'chevron-down'}
                size={rs(22, scale)}
                color={colors['app-primary'] ?? '#1a1a1a'}
              />
            </View>
            {categoriesExpanded && (
              <ScrollView
                style={dynamicStyles.categoriesList}
                showsVerticalScrollIndicator={true}
                nestedScrollEnabled
              >
                {MOCK_CATEGORIES.map(cat => (
                  <TouchableOpacity
                    key={cat.name}
                    activeOpacity={0.7}
                    style={dynamicStyles.categoryRow}
                  >
                    <Text style={dynamicStyles.categoryName} numberOfLines={1}>
                      {cat.name} ({cat.count})
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            )}
          </TouchableOpacity>
        </View>

        {/* Promo banner */}
        <View
          style={[
            dynamicStyles.section,
            { paddingHorizontal: horizontalPadding },
          ]}
        >
          <FeaturedDealWideBanner
            title={MOCK_PROMO.title}
            subtitle={MOCK_PROMO.subtitle}
            image={MOCK_PROMO.image}
            ctaText={MOCK_PROMO.ctaText}
            onPress={handleExploreNow}
          />
        </View>

        {/* Featured Fabrics */}
        <View
          style={[
            dynamicStyles.section,
            { paddingHorizontal: horizontalPadding },
          ]}
        >
          <View style={dynamicStyles.featuredHeader}>
            <Text style={dynamicStyles.sectionTitle}>Featured Fabrics</Text>
            <TouchableOpacity
              onPress={handleFilterPress}
              hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
              style={dynamicStyles.filterButton}
            >
              <Filter width={rs(24, scale)} height={rs(24, scale)} />
            </TouchableOpacity>
          </View>
          <View style={dynamicStyles.productsGrid}>
            {MOCK_FEATURED_PRODUCTS.map(item => (
              <View
                key={item.id}
                style={[
                  dynamicStyles.gridItem,
                  { width: `${gridItemWidthPercent}%` },
                ]}
              >
                <ProductCard
                  id={item.id}
                  title={item.title}
                  price={item.price}
                  image={item.image}
                  hasPlusBadge={item.hasPlusBadge}
                  hasNewArrivalBadge={item.hasNewBadge}
                  offer={item.offer}
                  flag={false}
                  inGrid
                  onPress={handleProductCardPress}
                  onCardPress={() =>
                    router.push({
                      pathname: '/productdetails',
                      params: { productId: item.id },
                    })
                  }
                />
              </View>
            ))}
          </View>
        </View>

        <View style={{ height: isTablet ? rs(48, scale) : rs(40, scale) }} />
      </ScrollView>

      <FilterBySheet
        visible={filterSheetOpen}
        onClose={handleFilterClose}
        onApply={handleFilterApply}
      />
    </SafeAreaView>
  );
}

const styles = (
  colors: Record<string, string>,
  r: ResponsiveTokens,
  isTablet?: boolean,
  scale?: number
) => {
  const s = scale ?? 1;
  return StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: colors['app-bg'],
    },
    scrollView: {
      flex: 1,
    },
    scrollContent: {
      paddingBottom: r.margin['2xl'] ?? 24,
    },
    section: {
      marginBottom: isTablet ? rs(24, s) : rs(20, s),
    },
    categoriesCard: {
      backgroundColor: colors['app-bg'],
      borderRadius: rs(16, s),
      paddingHorizontal: r.padding.lg,
      paddingTop: r.padding.lg,
      paddingBottom: r.padding.md,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.06,
      shadowRadius: rs(8, s),
      elevation: 3,
    },
    categoriesHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    categoriesTitle: {
      fontSize: isTablet
        ? r.typography.fontSize.lg
        : r.typography.fontSize.base,
      fontWeight: r.typography.fontWeight.bold,
      color: colors['app-primary'] ?? '#1a1a1a',
    },
    categoriesList: {
      maxHeight: rs(220, s),
      marginTop: r.margin.md,
    },
    categoryRow: {
      paddingVertical: r.padding.sm,
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: colors['border'] ?? '#eee',
    },
    categoryName: {
      fontSize: r.typography.fontSize.sm,
      color: colors['app-primary'] ?? '#1a1a1a',
      fontWeight: r.typography.fontWeight.normal,
    },
    sectionTitle: {
      fontSize: isTablet ? rs(18, s) : r.typography.fontSize.lg,
      fontWeight: r.typography.fontWeight.medium,
      color: colors['app-primary'] ?? '#1a1a1a',
      marginBottom: rs(12, s),
    },
    featuredHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: r.margin.md,
    },
    filterButton: {
      padding: r.padding.xs,
    },
    productsGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      width: '100%',
    },
    gridItem: {
      marginBottom: rs(12, s),
    },
  });
};
