import { Filter } from '@/assets/icons';
import { typography, margin, padding, useTheme } from '@glen-raven/ui/themes';
import { View, Text, StyleSheet, FlatList, ScrollView } from 'react-native';
import CategoryCard from './CategoryCard';
import WideBannerCard from './WideBannerCard';
import { SafeAreaView } from 'react-native-safe-area-context';
import ProductCard from '@/src/components/ui/dashboardscreencomponent/ProductCard';
import { useRouter } from 'expo-router';
import FilterChip from './FilterChip';
import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';

const categories = [
  { title: 'Awning', image: require('@/assets/images/shop_product_01img.jpg') },
  {
    title: 'Upholstery',
    image: require('@/assets/images/shop_product_02img.jpg'),
  },
  { title: 'Marine', image: require('@/assets/images/shop_product_03img.jpg') },
  {
    title: 'Shade Sail',
    image: require('@/assets/images/shop_product_04img.jpg'),
  },
];

const { fontSize, fontWeight } = typography;

interface ShopScreenProps {}

export default function ShopScreen({}: ShopScreenProps) {
  const { colors } = useTheme();
  const dynamicStyles = styles(colors);
  const router = useRouter();

  const [isAddressSheetOpen, setIsAddressSheetOpen] = useState(false);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);

  const recommendedData = [
    {
      id: '#603125',
      title: 'Sunbrella Awning / Marine 46" Equate Cashmere 4709-0000',
      price: '$1,000 - $1,000',
      image:
        'https://cdn.pixabay.com/photo/2016/10/17/13/51/navy-blue-1747663_1280.jpg',
      hasNewBadge: true,
      offer: '56% off',
    },
    {
      id: '#603126',
      title: 'Sunbrella Awning / Marine 46" Equate Cashmere 4709-0000',
      price: '$17.24 - $19.03',
      image:
        'https://cdn.pixabay.com/photo/2016/10/17/13/53/velvet-1747666_1280.jpg',
      hasPlusBadge: true,
    },
    {
      id: '#603127',
      title: 'Sunbrella Awning / Marine 46" Equate Cashmere 4709-0000',
      price: '$17.24 - $19.03',
      image:
        'https://cdn.pixabay.com/photo/2016/10/17/13/51/navy-blue-1747663_1280.jpg',
      hasNewBadge: true,
    },
    {
      id: '#603128',
      title: 'Sunbrella Awning / Marine 46" Equate Cashmere 4709-0000',
      price: '$17.24 - $19.03',
      image:
        'https://cdn.pixabay.com/photo/2017/08/21/22/30/red-2667172_1280.jpg',
    },
    {
      id: '#603125',
      title: 'Sunbrella Awning / Marine 46" Equate Cashmere 4709-0000',
      price: '$1,000 - $1,000',
      image:
        'https://cdn.pixabay.com/photo/2016/10/17/13/53/velvet-1747666_1280.jpg',
      hasPlusBadge: true,
    },
    {
      id: '#603126',
      title: 'Sunbrella Awning / Marine 46" Equate Cashmere 4709-0000',
      price: '$17.24 - $19.03',
      image:
        'https://cdn.pixabay.com/photo/2016/10/17/13/51/navy-blue-1747663_1280.jpg',
      hasNewBadge: true,
      offer: '56% off',
    },
  ];

  const filter = [
    'All',
    'Fabric',
    'Hardware',
    'Trim & Cord',
    'Clean, Protect, Adhere',
  ];

  const MOCK_LISTS = [
    { id: '1', name: 'My list 01' },
    { id: '2', name: 'My list 02' },
    { id: '3', name: 'My list 03' },
  ];

  const movetoMaterialProduct = (item: any) => {
    router.push({ pathname: '/materialproduct', params: item });
  };

  const handleProductCardPress = () => {
    console.log('handleProductCardPress called');

    console.log('Current isAddressSheetOpen:', isAddressSheetOpen);

    console.log('Setting isAddressSheetOpen to true');
    setShowSuccessPopup(false);
    setIsAddressSheetOpen(true);
  };
  const onCloseAddressSheet = () => {
    setShowSuccessPopup(false);
    setIsAddressSheetOpen(false);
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

  return (
    <SafeAreaView style={dynamicStyles.safeArea} edges={['top']}>
      <Text style={dynamicStyles.header}>Shop Products</Text>
      {showSuccessPopup && renderSuccessPopup()}
      <ScrollView
        style={dynamicStyles.container}
        showsVerticalScrollIndicator={false}
      >
        <Text style={dynamicStyles.sectionShopTitle}>Shop By Market</Text>
        <View style={dynamicStyles.productsHeaderRow}>
          <FlatList
            data={categories}
            numColumns={2}
            style={{ marginRight: margin.md }}
            scrollEnabled={false}
            keyExtractor={item => item.title}
            renderItem={({ item }) => (
              <CategoryCard
                title={item.title}
                image={item.image}
                onPress={() => movetoMaterialProduct(item)}
              />
            )}
          />

          <WideBannerCard
            title="Designer and workrooms"
            image={require('@/assets/images/shop_product_05img.jpg')}
          />
          <View style={dynamicStyles.shopbytext}>
            <Text style={dynamicStyles.sectionTitle}>Shop by Products</Text>
            <Filter />
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}
          >
            {/* {filter.map((item, index) => ( */}
            <FilterChip label={'All'} active />
            <FilterChip label={'Fabric'} />
            <FilterChip label={'Hardware'} />
            <FilterChip label={'Trim & Cord'} />
            <FilterChip label={'Clean, Protect, Adhere'} />
            {/* ))} */}
          </ScrollView>
          <View style={dynamicStyles.recommendedGrid}>
            {recommendedData.map((item, index) => (
              <View key={index} style={dynamicStyles.gridItem}>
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
        </View>
        <View style={{ height: 50 }}></View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = (colors: any) =>
  StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: colors['app-bg'],
      marginBottom: margin.xl,
    },
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    header: {
      fontSize: fontSize.xl,
      fontWeight: fontWeight.medium,
      textAlign: 'center',
      marginBottom: margin.lg,
      marginTop: margin.lg,
    },
    sectionShopTitle: {
      fontSize: fontSize.lg,
      fontWeight: fontWeight.medium,
      marginBottom: margin.lg,
      marginTop: margin['2xl'],
      marginLeft: margin['2xl'],
    },
    sectionTitle: {
      fontSize: fontSize.lg,
      fontWeight: fontWeight.medium,
      marginBottom: margin.lg,
      marginTop: margin['2xl'],
    },
    productsHeaderRow: {
      paddingLeft: padding.xl,
    },
    shopbytext: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginRight: margin['2xl'],
      alignItems: 'center',
    },
    recommendedGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      paddingRight: padding.md,
      justifyContent: 'space-between',
      marginTop: margin.xl,
    },
    gridItem: {
      width: '50%',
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
