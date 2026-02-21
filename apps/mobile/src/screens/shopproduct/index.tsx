import { useTheme, useResponsive, padding } from '@glen-raven/ui/themes';
import { View, Text, StyleSheet, ScrollView, PixelRatio } from 'react-native';
import CategoryCard from './CategoryCard';
import WideBanner from '@/src/components/ui/dashboardscreencomponent/WideBanner';
import PromoCategoryCard from '@/src/components/ui/dashboardscreencomponent/CategoryCard';
import BoughtFrequentlyCard from './BoughtFrequentlyCard';
import { SafeAreaView } from 'react-native-safe-area-context';
import BottomSheet from '@/src/components/ui/BottomSheet';
import MyListView from '@/src/components/ui/MyListView';
import { useRouter } from 'expo-router';
import type { ResponsiveTokens } from '@glen-raven/ui';
import {
  Logger,
  useAuthStore,
  usePromoBannersQuery,
  parsePromoGridFromResponse,
} from '@glen-raven/shared';
import { useState, useCallback, useMemo } from 'react';
import { Ionicons } from '@expo/vector-icons';
import {
  MOCK_BOUGHT_FREQUENTLY,
  type BoughtFrequentlyProduct,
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
  const wcToken = useAuthStore(
    state => state.mobileAuthResponse?.WCToken ?? null
  );

  const { data: promoData } = usePromoBannersQuery({
    logResponse: false,
    wcToken: wcToken ?? undefined,
  });
  const promoGrid = useMemo(
    () => parsePromoGridFromResponse(promoData),
    [promoData]
  );
  const { wideBannerData, selectHardwareData, marineVinylsData } = promoGrid;

  const [isAddressSheetOpen, setIsAddressSheetOpen] = useState(false);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [filterSheetOpen, setFilterSheetOpen] = useState(false);
  const [activeFilterId, setActiveFilterId] = useState<string>('all');

  const numColumns = Math.max(2, suggestedColumns);
  const gridItemWidthPercent = (96 - 1) / numColumns; // ~49% for 2 cols, leaves gap
  const horizontalPadding = isTablet ? rs(24, scale) : rs(30, scale);
  const gap = isTablet ? rs(16, scale) : rs(3, scale);

  const movetoMaterialProduct = useCallback(
    (item: string) => {
      router.push({
        pathname: '/materialproduct',
        params: { title: item },
      });
    },
    [router]
  );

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
      <View
        style={[
          dynamicStyles.headerRow,
          { paddingHorizontal: horizontalPadding },
        ]}
      >
        <Text style={dynamicStyles.header}>Shop Products</Text>
      </View>

      {showSuccessPopup && renderSuccessPopup()}

      <ScrollView
        style={dynamicStyles.scrollView}
        contentContainerStyle={dynamicStyles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Main categories 2x2 */}
        <View
          style={[
            dynamicStyles.section,
            { paddingHorizontal: horizontalPadding },
          ]}
        >
          <View style={dynamicStyles.categoriesGrid}>
            <View style={[dynamicStyles.categoryCell, { paddingRight: 11 }]}>
              <CategoryCard
                title={'Fabric'}
                image={require('@/assets/images/shop_product_01img.jpg')}
                onPress={() => movetoMaterialProduct('fabric')}
              />
            </View>
            <View style={[dynamicStyles.categoryCell, { paddingLeft: 5 }]}>
              <CategoryCard
                title={'Trim and Cord'}
                image={require('@/assets/images/shop_product_02img.jpg')}
                onPress={() => movetoMaterialProduct('trim-cord')}
              />
              <CategoryCard
                title={'Hardware'}
                image={require('@/assets/images/shop_product_03img.jpg')}
                onPress={() => movetoMaterialProduct('hardware')}
              />
            </View>
          </View>
          <View style={dynamicStyles.categoriesGrid}>
            <CategoryCard
              title={'Clean, Protect, Adhere'}
              image={require('@/assets/images/shop_product_04img.jpg')}
              onPress={() => movetoMaterialProduct('fabric')}
            />
          </View>
        </View>

        {wideBannerData || selectHardwareData || marineVinylsData ? (
          <>
            <View style={[{ paddingHorizontal: horizontalPadding }]}>
              <Text style={dynamicStyles.featuredDealsTitle}>
                Featured Deals
              </Text>
            </View>
            {wideBannerData && (
              <View style={[dynamicStyles.section]}>
                <WideBanner
                  title={wideBannerData.title}
                  subtitle={wideBannerData.subtitle ?? ''}
                  buttonText={wideBannerData.cta?.text ?? 'Explore Now'}
                  onPress={() =>
                    router.push({
                      pathname: '/fabricView',
                      params: { title: 'New Fabric' },
                    })
                  }
                  image={{ uri: wideBannerData.imageUrl }}
                />
              </View>
            )}
            <View style={[dynamicStyles.categoryRow]}>
              {selectHardwareData && (
                <PromoCategoryCard
                  title="Select Hardware"
                  subtitle={selectHardwareData.subtitle ?? ''}
                  badgeText={
                    selectHardwareData.badge?.text ??
                    selectHardwareData.cta?.text ??
                    'Upto 30% OFF'
                  }
                  subscriptionFlag={
                    selectHardwareData.cta?.style === 'filledAccent'
                  }
                  onPress={() =>
                    router.push({
                      pathname: '/fabricView',
                      params: { title: 'Selected Hardware' },
                    })
                  }
                  image={{ uri: selectHardwareData.imageUrl }}
                />
              )}
              {marineVinylsData && (
                <PromoCategoryCard
                  title="Marine Vinyls"
                  subtitle={marineVinylsData.subtitle ?? ''}
                  badgeText={
                    marineVinylsData.badge?.text ??
                    marineVinylsData.cta?.text ??
                    'Trivantage Plus'
                  }
                  subscriptionFlag={
                    marineVinylsData.cta?.style === 'filledAccent'
                  }
                  onPress={() =>
                    router.push({
                      pathname: '/fabricView',
                      params: { title: "Marine Vinyl's" },
                    })
                  }
                  image={{ uri: marineVinylsData.imageUrl }}
                />
              )}
            </View>
          </>
        ) : null}
        <View style={dynamicStyles.section}>
          <Text style={[dynamicStyles.sectionTitle]}>Bought Frequently</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={[
              dynamicStyles.horizontalScroll,
              { paddingHorizontal: padding.lg },
              // {  paddingRight: horizontalPadding },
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
              />
            ))}
          </ScrollView>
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
      ></BottomSheet>
    </SafeAreaView>
  );
}

const styles = (
  colors: Record<string, string>,
  r: {
    scaleFactor?: number;
    margin?: Record<string, number>;
    typography?: {
      fontSize?: Record<string, number>;
      fontWeight?: Record<string, string>;
    };
  },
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
      marginBottom: isTablet ? rs(24, scale) : rs(15, scale),
    },
    sectionTitle: {
      paddingHorizontal: r?.padding?.xl ?? 24,
      fontSize: isTablet ? rs(18, scale) : rs(16, scale),
      fontWeight: (r?.typography?.fontWeight?.medium as any) ?? '500',
      color: colors.foreground ?? '#1a1a1a',
      marginBottom: rs(12, scale),
      marginTop: rs(12, scale),
    },
    categoriesGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      marginHorizontal: -rs(6, scale),
    },
    categoryCell: {
      width: '50%',
      height: rs(250, scale),
    },
    categoryRow: {
      flexDirection: 'row',
      gap: r?.margin?.md ?? 12,
      // marginTop: r?.margin?.md ?? 12,
      marginBottom: isTablet ? rs(24, scale) : rs(15, scale),
      paddingHorizontal: r.padding['2xl'],
    },
    featuredDealsHeader: {
      // marginBottom: rs(12, scale),
    },
    featuredDealsTitle: {
      fontSize: isTablet ? rs(20, scale) : rs(18, scale),
      fontWeight: (r?.typography?.fontWeight?.bold as any) ?? '700',
      color: colors.foreground ?? '#1a1a1a',
    },
    smallDealsRow: {
      flexDirection: 'row',
      marginHorizontal: -rs(6, scale),
    },
    horizontalScroll: {
      paddingVertical: rs(8, scale),
    },
    shopByRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: rs(12, scale),
      marginTop: rs(12, scale),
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
