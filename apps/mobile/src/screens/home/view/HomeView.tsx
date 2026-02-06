import HomeHeader from '@/src/components/ui/dashboardscreencomponent/HomeHeader';
import PromoCarousel from '@/src/components/ui/dashboardscreencomponent/PromoCarousel';
import WideBanner from '@/src/components/ui/dashboardscreencomponent/WideBanner';
import ProductCard from '@/src/components/ui/dashboardscreencomponent/ProductCard';
import MembershipCard from '@/src/components/ui/dashboardscreencomponent/MembershipCard';
import CategoryCard from '@/src/components/ui/dashboardscreencomponent/CategoryCard';
import AddQuantityPopup from '@/src/components/ui/AddQuantityPopup';
import { typography, padding, margin } from '@glen-raven/ui';
import BottomSheet from '@/src/components/ui/BottomSheet';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, View, Text, TouchableOpacity, } from 'react-native';
import { useTheme } from '@glen-raven/ui/themes';
import { SafeAreaView } from 'react-native-safe-area-context';

const { fontSize, fontWeight } = typography;

interface HomeViewProps {
  isGuest?: boolean;
}

const HomeView: React.FC<HomeViewProps> = ({ isGuest = false }) => {
  const { colors } = useTheme();
  const dynamicStyles = styles(colors);

  const [isAddressSheetOpen, setIsAddressSheetOpen] = useState(false);
  const carouselList = [
    {
      label: 'Shipping is |50%| Cheaper',
      description:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut et',
      imageUrl: 'https://example.com/images/winter-sale.jpg',
      date: '2026-01-10',
    },
    {
      label: 'New Arrivals |Free| Gift',
      description: 'Check out the latest trends added to our store this week.',
      imageUrl: 'https://example.com/images/new-arrivals.jpg',
      date: '2026-01-15',
    },
    {
      label: 'Exclusive |Member| Offer',
      description:
        'Members get early access to exclusive deals and premium products.',
      imageUrl: 'https://example.com/images/member-offer.jpg',
      date: '2026-01-20',
    },
    {
      label: 'Exclusive |Member| Offer',
      description:
        'Members get early access to exclusive deals and premium products.',
      imageUrl: 'https://example.com/images/member-offer.jpg',
      date: '2026-01-20',
    },
  ];

  const continueShoppingData = [
    {
      id: '#503125',
      title: 'Sunbrella Awning / Marine 46" Equate Cashmere 4709-0000',
      price: '$17.24 - $19.03',
      image: require('@/assets/images/Product_01.png'),
      hasPlusBadge: true,
    },
    {
      id: '#503126',
      title: 'Sunbrella Awning / Marine 46" Equate Cashmere 4709-0000',
      price: '$17.24 - $19.03',
      image: require('@/assets/images/Product_02.png'),
    },
    {
      id: '#503125',
      title: 'Sunbrella Awning / Marine 46" Equate Cashmere 4709-0000',
      price: '$17.24 - $19.03',
      image: require('@/assets/images/Product_01.png'),
      hasPlusBadge: true,
    },
    {
      id: '#503126',
      title: 'Sunbrella Awning / Marine 46" Equate Cashmere 4709-0000',
      price: '$17.24 - $19.03',
      image: require('@/assets/images/Product_01.png'),
    },
  ];

  const recommendedData = [
    {
      id: '#603125',
      title: 'Sunbrella Awning / Marine 46" Equate Cashmere 4709-0000',
      price: '$1,000 - $1,000',
      image: require('@/assets/images/Product_03.png'),
      hasPlusBadge: true,
    },
    {
      id: '#603126',
      title: 'Sunbrella Awning / Marine 46" Equate Cashmere 4709-0000',
      price: '$17.24 - $19.03',
      image: require('@/assets/images/Product_04.png'),
      hasPlusBadge: true,
    },
    {
      id: '#603127',
      title: 'Sunbrella Awning / Marine 46" Equate Cashmere 4709-0000',
      price: '$17.24 - $19.03',
      image: require('@/assets/images/Product_05.png'),
      hasNewArrivalBadge: true,
    },
    {
      id: '#603128',
      title: 'Sunbrella Awning / Marine 46" Equate Cashmere 4709-0000',
      price: '$17.24 - $19.03',
      image: require('@/assets/images/Product_06.png'),
    },
  ];

  const onCloseAddressSheet = () => {
    setIsAddressSheetOpen(false);
  }

  const handleProductCardPress = () => {
    console.log('handleProductCardPress called');
    console.log('isGuest:', isGuest);
    console.log('Current isAddressSheetOpen:', isAddressSheetOpen);

    console.log('Setting isAddressSheetOpen to true');
    setIsAddressSheetOpen(true);
  }

  return (
    <SafeAreaView style={dynamicStyles.safeArea} edges={['top']}>
      <ScrollView
        style={dynamicStyles.container}
        contentContainerStyle={dynamicStyles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <HomeHeader />
        <PromoCarousel carouselList={carouselList} />
        <View style={dynamicStyles.sectionHeader}>
          <Text style={dynamicStyles.sectionTitle}>Continue shopping</Text>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={dynamicStyles.horizontalScroll}
        >
          {continueShoppingData.map((item, index) => (
            <ProductCard key={index} {...item} flag={true} isGuest={isGuest} onPress={handleProductCardPress} />
          ))}
        </ScrollView>
        <MembershipCard />
        <WideBanner
          title="New Fabric Available"
          subtitle="Explore the vibrant colors and durable material"
          buttonText="Explore Now"
          image={require('@/assets/images/frame_first.jpg')}
        />
        <View style={dynamicStyles.categoryRow}>
          <CategoryCard
            title="Select Hardware"
            subtitle="Great Deals"
            badgeText="Upto 30% OFF"
            subscriptionFlag={false}
            image={require('@/assets/images/frame_sec.jpg')}
          />
          <CategoryCard
            title="Marine Vinyls"
            subtitle="Find the best here"
            badgeText="Trivantage Plus"
            subscriptionFlag={true}
            image={require('@/assets/images/frame_thired.jpg')}
          />
        </View>

        <View style={[dynamicStyles.sectionHeader]}>
          <Text style={dynamicStyles.sectionTitle}>Recommended for you</Text>
          <TouchableOpacity>
            <Text style={dynamicStyles.seeAllText}>see all</Text>
          </TouchableOpacity>
        </View>

        <View style={dynamicStyles.recommendedGrid}>
          {recommendedData.map((item, index) => (
            <View key={index} style={dynamicStyles.gridItem}>
              <ProductCard {...item} flag={false} isGuest={isGuest} />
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

          <AddQuantityPopup onClose={onCloseAddressSheet} />

        </BottomSheet>
      </ScrollView>

    </SafeAreaView>
  );
};

const styles = (colors: any) =>
  StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: colors['app-bg'],
    },
    container: {
      flex: 1,
      backgroundColor: colors['app-bg'],
      paddingBottom: padding['2xl'],
      marginBottom: margin['2xl'],
    },
    contentContainer: {
      paddingBottom: 100,
    },
    sectionHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: padding['2xl'],
      marginTop: margin['3xl'],
      marginBottom: margin.md,
    },
    sectionTitle: {
      fontSize: fontSize.lg,
      fontWeight: fontWeight.medium,
      color: colors['app-primary'],
    },
    seeAllText: {
      fontSize: fontSize.sm,
      color: colors['app-primary'],
    },
    horizontalScroll: {
      paddingHorizontal: padding['2xl'],
      paddingBottom: padding.md,
    },
    categoryRow: {
      flexDirection: 'row',
      paddingHorizontal: padding['2xl'],
      gap: margin.md,
      marginTop: margin.md,
    },
    recommendedGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      paddingLeft: padding.xl,
      paddingRight: padding.md,
      justifyContent: 'space-between',
    },
    gridItem: {
      width: '50%',
    },
    loadingContainer: {
      alignItems: 'center',
      paddingVertical: padding.md,
    },
    loadingText: {
      color: colors.tertiary,
      fontSize: fontSize.sm,
    },
  });

export default HomeView;
