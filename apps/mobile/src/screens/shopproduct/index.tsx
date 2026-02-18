import { Filter } from '@/assets/icons';
import { useTheme, useResponsive } from '@glen-raven/ui/themes';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  PixelRatio,
  TouchableOpacity,
} from 'react-native';
import CategoryCard from './CategoryCard';
import FeaturedDealWideBanner from './FeaturedDealWideBanner';
import FeaturedDealSmallCard from './FeaturedDealSmallCard';
import BoughtFrequentlyCard from './BoughtFrequentlyCard';
import FilterBySheet from './FilterBySheet';
import FilterChip from './FilterChip';
import { SafeAreaView } from 'react-native-safe-area-context';
import ProductCard from '@/src/components/ui/ProductCard';
import BottomSheet from '@/src/components/ui/BottomSheet';
import MyListView from '@/src/components/ui/MyListView';
import { useRouter } from 'expo-router';
import { Logger } from '@glen-raven/shared';
import { useState, useCallback } from 'react';
import { Ionicons } from '@expo/vector-icons';
import {
  MOCK_SHOP_CATEGORIES,
  MOCK_FEATURED_DEAL_WIDE,
  MOCK_FEATURED_DEALS_SMALL,
  MOCK_BOUGHT_FREQUENTLY,
  MOCK_FEATURED_PRODUCTS,
  MOCK_FILTER_CHIPS,
  type ShopCategory,
  type BoughtFrequentlyProduct,
  type ShopProductCard,
} from './mockData';

function rs(value: number, scale: number): number {
  return PixelRatio.roundToNearestPixel(value * scale);
}

const MOCK_LISTS = [
  { id: '1', name: 'My list 01' },
  { id: '2', name: 'My list 02' },
  { id: '3', name: 'My list 03' },
];

export default function ShopScreen() {
  const { colors, responsive } = useTheme();
  const { suggestedColumns, isTablet } = useResponsive();
  const scale = responsive?.scaleFactor ?? 1;
  const dynamicStyles = styles(colors, responsive, isTablet);
  const router = useRouter();

  const [isAddressSheetOpen, setIsAddressSheetOpen] = useState(false);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [filterSheetOpen, setFilterSheetOpen] = useState(false);
  const [activeFilterId, setActiveFilterId] = useState<string>('all');

  const numColumns = Math.max(2, suggestedColumns);
  const gridItemWidthPercent = (96-1) / numColumns; // ~49% for 2 cols, leaves gap
  const horizontalPadding = isTablet ? rs(24, scale) : rs(20, scale);
  const gap = isTablet ? rs(16, scale) : rs(3, scale);

  const movetoMaterialProduct = useCallback(
    (item: ShopCategory) => {
      router.push({
        pathname: (item.route as any) ?? '/materialproduct',
        params: { title: item.title, id: item.id },
      });
    },
    [router]
  );

  const handleProductCardPress = useCallback(() => {
    Logger.debug('ShopProduct', 'handleProductCardPress called');
    setShowSuccessPopup(false);
    setIsAddressSheetOpen(true);
  }, []);

  const onCloseAddressSheet = useCallback(() => {
    setShowSuccessPopup(false);
    setIsAddressSheetOpen(false);
  }, []);

  const handleAddToMyList = useCallback((listId: string) => {
    Logger.debug('ShopProduct', 'Add to list', listId);
    setShowSuccessPopup(true);
    setTimeout(() => {
      setShowSuccessPopup(false);
      setIsAddressSheetOpen(false);
    }, 2000);
  }, []);

  const handleFilterApply = useCallback((filters: Record<string, unknown>) => {
    Logger.debug('ShopProduct', 'Filters applied', filters);
    setFilterSheetOpen(false);
  }, []);

  const handleExploreNow = useCallback(() => {
    router.push({
      pathname: '/fabricView',
      params: { title: 'New Fabric' },
    });
  }, [router]);

  const renderSuccessPopup = () => (
    <View style={dynamicStyles.popupOverlay}>
      <View style={dynamicStyles.popupContainer}>
        <View style={dynamicStyles.checkCircle}>
          <Ionicons name="checkmark" size={rs(30, scale)} color="#FFF" />
        </View>
        <Text style={dynamicStyles.popupText}>Item Added</Text>
        <Text style={dynamicStyles.popupText}>to List</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={dynamicStyles.safeArea} edges={['top']}>
      <View style={[dynamicStyles.headerRow, { paddingHorizontal: horizontalPadding }]}>
        <Text style={dynamicStyles.header}>Shop Products</Text>
      </View>

      {showSuccessPopup && renderSuccessPopup()}

      <ScrollView
        style={dynamicStyles.scrollView}
        contentContainerStyle={dynamicStyles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Main categories 2x2 */}
        <View style={[dynamicStyles.section, { paddingHorizontal: horizontalPadding }]}>
          <View style={dynamicStyles.categoriesGrid}>
            {MOCK_SHOP_CATEGORIES.map(item => (
              <View key={item.id} style={dynamicStyles.categoryCell}>
                <CategoryCard
                  title={item.title}
                  image={item.image}
                  onPress={() => movetoMaterialProduct(item)}
                />
              </View>
            ))}
          </View>
        </View>

        <View style={[dynamicStyles.shopByRow,{paddingHorizontal: horizontalPadding}]}>
            <Text style={dynamicStyles.sectionTitle}>Featured Deals</Text>
            <TouchableOpacity
              onPress={() => setFilterSheetOpen(true)}
              hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
            >
              <Filter width={24} height={24} />
            </TouchableOpacity>
          </View>

        {/* Featured Deals: wide banner */}
        <View style={[dynamicStyles.section, { paddingHorizontal: horizontalPadding }]}>
          <FeaturedDealWideBanner
            title={MOCK_FEATURED_DEAL_WIDE.title}
            subtitle={MOCK_FEATURED_DEAL_WIDE.subtitle}
            image={MOCK_FEATURED_DEAL_WIDE.image}
            ctaText={MOCK_FEATURED_DEAL_WIDE.ctaText}
            onPress={handleExploreNow}
          />
        </View>

        {/* Featured Deals: two small cards */}
        <View style={[dynamicStyles.section, { paddingHorizontal: horizontalPadding }]}>
          <View style={dynamicStyles.smallDealsRow}>
            {MOCK_FEATURED_DEALS_SMALL.map(deal => (
              <FeaturedDealSmallCard
                key={deal.id}
                title={deal.title}
                subtitle={deal.subtitle}
                badgeText={deal.badgeText}
                image={deal.image}
                onPress={() =>
                  router.push({
                    pathname: '/fabricView',
                    params: { title: deal.title },
                  })
                }
              />
            ))}
          </View>
        </View>

        {/* Bought Frequently */}
        <View style={dynamicStyles.section}>
          <Text style={[dynamicStyles.sectionTitle, { paddingHorizontal: horizontalPadding }]}>
            Bought Frequently
          </Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={[
              dynamicStyles.horizontalScroll,
              { paddingLeft: horizontalPadding, paddingRight: horizontalPadding },
            ]}
          >
            {MOCK_BOUGHT_FREQUENTLY.map((item: BoughtFrequentlyProduct) => (
              <BoughtFrequentlyCard
                key={item.id}
                id={item.id}
                title={item.title}
                image={item.image}
                onPress={() =>
                  router.push({
                    pathname: '/productdetails',
                    params: { productId: item.id },
                  })
                }
                onAddToCart={handleProductCardPress}
              />
            ))}
          </ScrollView>
        </View>

        {/* Shop by Products: filter chips + grid */}
        <View style={[dynamicStyles.section, { paddingHorizontal: horizontalPadding }]}>
          <View style={dynamicStyles.shopByRow}>
            <Text style={dynamicStyles.sectionTitle}>Shop by Products</Text>
            <TouchableOpacity
              onPress={() => setFilterSheetOpen(true)}
              hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
            >
              <Filter width={24} height={24} />
            </TouchableOpacity>
          </View>
          {/* <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={dynamicStyles.chipsScroll}
            contentContainerStyle={dynamicStyles.chipsContent}
          >
            {MOCK_FILTER_CHIPS.map(chip => (
              <FilterChip
                key={chip.id}
                label={chip.label}
                active={activeFilterId === chip.id}
                onPress={() => setActiveFilterId(chip.id)}
              />
            ))}
          </ScrollView> */}

          {/* <View style={[dynamicStyles.productsGrid, { gap }]}>
            {MOCK_FEATURED_PRODUCTS.map((item: ShopProductCard) => (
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
          </View> */}
        </View>

        <View style={{ height: isTablet ? rs(48, scale) : rs(40, scale) }} />
      </ScrollView>

      <BottomSheet
        visible={isAddressSheetOpen}
        onClose={onCloseAddressSheet}
        title=""
        leftActionLabel=""
        onLeftActionPress={onCloseAddressSheet}
        handleColor="#626262"
        maxHeightPct={0.78}
      >
        <MyListView
          productId=""
          mockLists={MOCK_LISTS}
          handleAddToMyList={handleAddToMyList}
          onClose={onCloseAddressSheet}
        />
      </BottomSheet>

      <FilterBySheet
        visible={filterSheetOpen}
        onClose={() => setFilterSheetOpen(false)}
        onApply={handleFilterApply}
      />
    </SafeAreaView>
  );
}

const styles = (
  colors: Record<string, string>,
  r: { scaleFactor?: number; margin?: Record<string, number>; typography?: { fontSize?: Record<string, number>; fontWeight?: Record<string, string> } },
  isTablet?: boolean
) => {
  const scale = r?.scaleFactor ?? 1;
  return StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: colors['app-bg'],
    },
    headerRow: {
      paddingTop: isTablet ? rs(16, scale) : rs(12, scale),
      paddingBottom: isTablet ? rs(16, scale) : rs(12, scale),
    },
    header: {
      fontSize: isTablet ? rs(24, scale) : rs(20, scale),
      fontWeight: (r?.typography?.fontWeight?.medium as any) ?? '500',
      color: colors.foreground ?? '#1a1a1a',
      textAlign: 'center',
    },
    scrollView: {
      flex: 1,
    },
    scrollContent: {
      paddingBottom: r?.margin?.xl ?? 24,
    },
    section: {
      marginBottom: isTablet ? rs(24, scale) : rs(20, scale),
    },
    sectionTitle: {
      fontSize: isTablet ? rs(18, scale) : rs(16, scale),
      fontWeight: (r?.typography?.fontWeight?.medium as any) ?? '500',
      color: colors.foreground ?? '#1a1a1a',
      marginBottom: rs(12, scale),
    },
    categoriesGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      marginHorizontal: -rs(6, scale),
    },
    categoryCell: {
      width: '50%',
      paddingHorizontal: rs(6, scale),
      marginBottom: rs(12, scale),
    },
    smallDealsRow: {
      flexDirection: 'row',
      marginHorizontal: -6,
    },
    horizontalScroll: {
      paddingVertical: rs(8, scale),
    },
    shopByRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: rs(12, scale),
    },
    chipsScroll: {
      marginHorizontal: -rs(4, scale),
    },
    chipsContent: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: rs(8, scale),
      marginBottom: rs(16, scale),
    },
    productsGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      width: '100%',
    
    },
    gridItem: {
      width: '100%',
      marginBottom: rs(12, scale),
    },
    popupOverlay: {
      ...StyleSheet.absoluteFillObject,
      backgroundColor: 'rgba(0,0,0,0.15)',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 10,
    },
    popupContainer: {
      backgroundColor: 'rgba(80,80,80,0.92)',
      width: rs(150, scale),
      height: rs(150, scale),
      borderRadius: 20,
      justifyContent: 'center',
      alignItems: 'center',
    },
    checkCircle: {
      width: rs(60, scale),
      height: rs(60, scale),
      borderRadius: rs(30, scale),
      borderWidth: 2,
      borderColor: '#FFF',
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 10,
    },
    popupText: {
      color: '#FFF',
      fontSize: rs(16, scale),
      fontWeight: '600',
      textAlign: 'center',
    },
  });
};
