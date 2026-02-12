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
import {
  ScrollView,
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Modal,
} from 'react-native';
import { useTheme } from '@glen-raven/ui/themes';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

const { fontSize, fontWeight } = typography;

interface HomeViewProps {}

const HomeView: React.FC<HomeViewProps> = () => {
  const { colors } = useTheme();
  const dynamicStyles = styles(colors);
  const router = useRouter();

  const [isAddressSheetOpen, setIsAddressSheetOpen] = useState(false);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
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
    console.log('handleProductCardPress called');

    console.log('Current isAddressSheetOpen:', isAddressSheetOpen);

    console.log('Setting isAddressSheetOpen to true');
    setShowSuccessPopup(false);
    setIsAddressSheetOpen(true);
  };
  const addaddress = () => {
    router.push('/addaddress');
  };
  const handleAddToMyList = (listId: string) => {
    console.log('Add to list:', listId);
    setShowSuccessPopup(true);
    setTimeout(() => {
      onCloseAddressSheet();
    }, 2000);
  };

  const renderSuccessPopup = () => (
    <View style={dynamicStyles.popupOverlay}>
      <View style={dynamicStyles.popupContainer}>
        <View style={dynamicStyles.checkCircle}>
          <Ionicons name="checkmark" size={30} color="#FFF" />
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

      <ScrollView
        style={dynamicStyles.container}
        contentContainerStyle={dynamicStyles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        <HomeHeader searchbtn={() => searchbtn()} />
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
        <WideBanner
          title="New Fabric Available"
          subtitle="Explore the vibrant colors and durable material"
          buttonText="Explore Now"
          onPress={() =>
            router.push({
              pathname: '/fabricView',
              params: { title: 'New Fabric' },
            })
          }
          image={require('@/assets/images/frame_first.jpg')}
        />
        <View style={dynamicStyles.categoryRow}>
          <CategoryCard
            title="Select Hardware"
            subtitle="Great Deals"
            badgeText="Upto 30% OFF"
            subscriptionFlag={false}
            onPress={() =>
              router.push({
                pathname: '/fabricView',
                params: { title: 'Selected Hardware' },
              })
            }
            image={require('@/assets/images/frame_sec.jpg')}
          />
          <CategoryCard
            title="Marine Vinyls"
            subtitle="Find the best here"
            badgeText="Trivantage Plus"
            subscriptionFlag={true}
            onPress={() =>
              router.push({
                pathname: '/fabricView',
                params: { title: "Marine Vinyl's" },
              })
            }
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
              <ProductCard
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
    popupOverlay: {
      ...StyleSheet.absoluteFillObject,
      backgroundColor: 'rgba(0,0,0,0.1)', // Light blur effect
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 10,
      flex: 1,
      // width: '100%',
      // height: "40%"
    },
    popupContainer: {
      backgroundColor: 'rgba(169, 169, 169, 0.9)', // Grayish transparency
      width: 150,
      height: 150,
      borderRadius: 20,
      justifyContent: 'center',
      alignItems: 'center',
    },
    checkCircle: {
      width: 60,
      height: 60,
      borderRadius: 30,
      borderWidth: 2,
      borderColor: '#FFF',
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 10,
    },
    popupText: {
      color: '#FFF',
      fontSize: 16,
      fontWeight: '600',
      textAlign: 'center',
    },
  });

export default HomeView;
