import HomeHeader from '@/src/components/ui/dashboardscreencomponent/HomeHeader';
import PromoBanners from '@/src/components/ui/dashboardscreencomponent/PromoBanners';
import WideBanner from '@/src/components/ui/dashboardscreencomponent/WideBanner';
import type { GridItem } from '@glen-raven/shared';
import ProductCard from '@/src/components/ui/dashboardscreencomponent/ProductCard';
import MembershipCard from '@/src/components/ui/dashboardscreencomponent/MembershipCard';
import CategoryCard from '@/src/components/ui/dashboardscreencomponent/CategoryCard';
import AddQuantityPopup from '@/src/components/ui/AddQuantityPopup';
import BottomSheet from '@/src/components/ui/BottomSheet';
import React, { useState, useCallback } from 'react';
import {
  PixelRatio,
  ScrollView,
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
} from 'react-native';
import { useAuthStore, Logger } from '@glen-raven/shared';
function rs(value: number, scale: number): number {
  return PixelRatio.roundToNearestPixel(value * scale);
}
import { useTheme, useResponsive } from '@glen-raven/ui/themes';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, usePathname } from 'expo-router';
import { captureGuestContextAndNavigateToLogin } from '@/src/services/guestContext';
import { Ionicons } from '@expo/vector-icons';
import type { ResponsiveTokens } from '@glen-raven/ui';

interface HomeViewProps {}

const HomeView: React.FC<HomeViewProps> = () => {
  const { colors, responsive } = useTheme();
  const { isGuest } = useAuthStore();
  const { suggestedColumns } = useResponsive();
  const dynamicStyles = styles(colors, responsive);
  const router = useRouter();
  const pathname = usePathname();
  const gridItemWidthPercent = 100 / suggestedColumns;

  const [isAddressSheetOpen, setIsAddressSheetOpen] = useState(false);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [wideBannerData, setWideBannerData] = useState<GridItem | null>(null);
  const [selectHardwareData, setSelectHardwareData] = useState<GridItem | null>(
    null
  );
  const [marineVinylsData, setMarineVinylsData] = useState<GridItem | null>(
    null
  );

  const handlePromoGridData = useCallback(
    (wb: GridItem | null, sh: GridItem | null, mv: GridItem | null) => {
      setWideBannerData(wb);
      setSelectHardwareData(sh);
      setMarineVinylsData(mv);
    },
    []
  );

  const continueShoppingData = [
    {
      id: '#503125',
      title: 'Sunbrella Awning / Marine 46" Equate Cashmere 4709-0000',
      price: '$17.24 - $19.03',
      image: {
        uri: 'https://cdn.pixabay.com/photo/2023/01/24/21/59/material-7742102_1280.jpg',
      },
      hasPlusBadge: true,
    },
    {
      id: '#503126',
      title: 'Sunbrella Awning / Marine 46" Equate Cashmere 4709-0000',
      price: '$17.24 - $19.03',
      image: {
        uri: 'https://cdn.pixabay.com/photo/2020/06/04/17/25/fabric-5259707_1280.jpg',
      },
    },
    {
      id: '#503125',
      title: 'Sunbrella Awning / Marine 46" Equate Cashmere 4709-0000',
      price: '$17.24 - $19.03',
      image: {
        uri: 'https://cdn.pixabay.com/photo/2020/06/04/17/29/fabric-5259748_1280.jpg',
      },
      hasPlusBadge: true,
    },
    {
      id: '#503126',
      title: 'Sunbrella Awning / Marine 46" Equate Cashmere 4709-0000',
      price: '$17.24 - $19.03',
      image: {
        uri: 'https://cdn.pixabay.com/photo/2020/06/04/17/21/fabric-5259684_1280.jpg',
      },
    },
    {
      id: '#503126',
      title: 'Sunbrella Awning / Marine 46" Equate Cashmere 4709-0000',
      price: '$17.24 - $19.03',
      image: {
        uri: 'https://cdn.pixabay.com/photo/2020/06/04/17/25/fabric-5259707_1280.jpg',
      },
    },
  ];

  const recommendedData = [
    {
      id: '#603125',
      title: 'Sunbrella Awning / Marine 46" Equate Cashmere 4709-0000',
      price: '$1,000 - $1,000',
      image: {
        uri: 'https://cdn.pixabay.com/photo/2020/06/04/17/25/fabric-5259707_1280.jpg',
      },
      hasPlusBadge: true,
    },
    {
      id: '#603126',
      title: 'Sunbrella Awning / Marine 46" Equate Cashmere 4709-0000',
      price: '$17.24 - $19.03',
      image: {
        uri: 'https://cdn.pixabay.com/photo/2020/06/04/17/21/fabric-5259684_1280.jpg',
      },
      hasPlusBadge: true,
    },
    {
      id: '#603127',
      title: 'Sunbrella Awning / Marine 46" Equate Cashmere 4709-0000',
      price: '$17.24 - $19.03',
      image: {
        uri: 'https://cdn.pixabay.com/photo/2020/06/04/17/29/fabric-5259748_1280.jpg',
      },
      hasNewArrivalBadge: true,
    },
    {
      id: '#603128',
      title: 'Sunbrella Awning / Marine 46" Equate Cashmere 4709-0000',
      price: '$17.24 - $19.03',
      image: {
        uri: 'https://cdn.pixabay.com/photo/2023/01/24/21/59/material-7742102_1280.jpg',
      },
    },
  ];

  const MOCK_LISTS = [
    { id: '1', name: 'My list 01' },
    { id: '2', name: 'My list 02' },
    { id: '3', name: 'My list 03' },
  ];

  const onCloseAddressSheet = () => {
    setShowSuccessPopup(false);
    setIsAddressSheetOpen(false);
  };

  const handleProductCardPress = () => {
    if (isGuest) {
      captureGuestContextAndNavigateToLogin(
        { pathname: pathname ?? '/(tabs)/home' },
        () => router.push('/login')
      );
      return;
    }
    Logger.debug('HomeView', 'handleProductCardPress called');
    setShowSuccessPopup(false);
    setIsAddressSheetOpen(true);
  };
  const addaddress = () => {
    router.push('/addaddress');
  };
  const handleAddToMyList = (listId: string) => {
    Logger.debug('HomeView', 'Add to list', listId);
    setShowSuccessPopup(true);
    setTimeout(() => {
      onCloseAddressSheet();
    }, 2000);
  };

  const popupCheckSize = rs(30, responsive.scaleFactor);
  const renderSuccessPopup = () => (
    <View style={dynamicStyles.popupOverlay}>
      <View style={dynamicStyles.popupContainer}>
        <View style={dynamicStyles.checkCircle}>
          <Ionicons name="checkmark" size={popupCheckSize} color="#FFF" />
        </View>
        <Text style={dynamicStyles.popupText}>Item Added</Text>
        <Text style={dynamicStyles.popupText}>to List</Text>
      </View>
    </View>
  );

  const searchbtn = () => {
    router.push('/searchproduct');
  };

  return (
    <SafeAreaView style={dynamicStyles.safeArea} edges={['top']}>
      {showSuccessPopup && renderSuccessPopup()}
      <HomeHeader searchbtn={() => searchbtn()} />
      <ScrollView
        style={dynamicStyles.container}
        contentContainerStyle={dynamicStyles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <PromoBanners onGridData={handlePromoGridData} />
        <View style={dynamicStyles.sectionHeader}>
          <Text style={dynamicStyles.sectionTitle}>Continue shopping</Text>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={dynamicStyles.horizontalScroll}
        >
          {continueShoppingData.map((item, index) => (
            <ProductCard
              key={index}
              {...item}
              flag={true}
              mockLists={MOCK_LISTS}
              onPress={handleProductCardPress}
              handleAddToMyList={handleAddToMyList}
            />
          ))}
        </ScrollView>
        <MembershipCard />
        {wideBannerData && (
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
        )}
        <View style={dynamicStyles.categoryRow}>
          {selectHardwareData && (
            <CategoryCard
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
            <CategoryCard
              title="Marine Vinyls"
              subtitle={marineVinylsData.subtitle ?? ''}
              badgeText={
                marineVinylsData.badge?.text ??
                marineVinylsData.cta?.text ??
                'Trivantage Plus'
              }
              subscriptionFlag={marineVinylsData.cta?.style === 'filledAccent'}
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

        <View style={[dynamicStyles.sectionHeader]}>
          <Text style={dynamicStyles.sectionTitle}>Recommended for you</Text>
          <TouchableOpacity>
            <Text style={dynamicStyles.seeAllText}>see all</Text>
          </TouchableOpacity>
        </View>

        <View style={dynamicStyles.recommendedGrid}>
          {recommendedData.map((item, index) => (
            <View
              key={index}
              style={[
                dynamicStyles.gridItem,
                { width: `${gridItemWidthPercent}%` },
              ]}
            >
              <ProductCard
                key={index}
                {...item}
                flag={false}
                mockLists={MOCK_LISTS}
                onPress={handleProductCardPress}
                handleAddToMyList={handleAddToMyList}
              />
            </View>
          ))}
        </View>
        <BottomSheet
          visible={isAddressSheetOpen}
          onClose={onCloseAddressSheet}
          title=""
          leftActionLabel=""
          onLeftActionPress={onCloseAddressSheet}
          handleColor="#626262"
          maxHeightPct={0.78}
        >
          <AddQuantityPopup
            address={addaddress}
            onClose={onCloseAddressSheet}
          />
        </BottomSheet>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = (colors: any, r: ResponsiveTokens) => {
  const scale = r.scaleFactor;
  return StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: colors['app-bg'],
    },
    container: {
      flex: 1,
      backgroundColor: colors['app-bg'],
      paddingBottom: r.padding['2xl'],
      marginBottom: r.margin['2xl'],
    },
    contentContainer: {
      paddingBottom: rs(100, scale),
    },
    sectionHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: r.padding['2xl'],
      marginTop: r.margin['3xl'],
      marginBottom: r.margin.md,
    },
    sectionTitle: {
      fontSize: r.typography.fontSize.lg,
      fontWeight: r.typography.fontWeight.medium,
      color: colors['app-primary'],
    },
    seeAllText: {
      fontSize: r.typography.fontSize.sm,
      color: colors['app-primary'],
    },
    horizontalScroll: {
      paddingHorizontal: r.padding['2xl'],
      paddingBottom: r.padding.md,
    },
    categoryRow: {
      flexDirection: 'row',
      paddingHorizontal: r.padding['2xl'],
      gap: r.margin.md,
      marginTop: r.margin.md,
    },
    recommendedGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      paddingLeft: r.padding.xl,
      paddingRight: r.padding.md,
      justifyContent: 'space-between',
    },
    gridItem: {
      paddingHorizontal: r.padding.xs,
    },
    loadingContainer: {
      alignItems: 'center',
      paddingVertical: r.padding.md,
    },
    loadingText: {
      color: colors.tertiary,
      fontSize: r.typography.fontSize.sm,
    },
    popupOverlay: {
      ...StyleSheet.absoluteFillObject,
      backgroundColor: 'rgba(0,0,0,0.1)',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 10,
      flex: 1,
    },
    popupContainer: {
      backgroundColor: 'rgba(169, 169, 169, 0.9)',
      width: rs(150, scale),
      height: rs(150, scale),
      borderRadius: rs(24, scale),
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
      marginBottom: r.padding.sm,
    },
    popupText: {
      color: '#FFF',
      fontSize: r.typography.fontSize.base,
      fontWeight: r.typography.fontWeight.semibold,
      textAlign: 'center',
    },
  });
};

export default HomeView;
