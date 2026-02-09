import { Filter } from '@/assets/icons';
import { typography, margin, padding, useTheme } from '@glen-raven/ui/themes';
import { View, Text, StyleSheet, FlatList, ScrollView } from 'react-native';
import CategoryCard from './CategoryCard';
import WideBannerCard from './WideBannerCard';
import { SafeAreaView } from 'react-native-safe-area-context';
import ProductCard from '@/src/components/ui/dashboardscreencomponent/ProductCard';
import { useRouter } from 'expo-router';
import FilterChip from './FilterChip';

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
  const recommendedData = [
    {
      id: '#603125',
      title: 'Sunbrella Awning / Marine 46" Equate Cashmere 4709-0000',
      price: '$1,000 - $1,000',
      image: require('https://cdn.pixabay.com/photo/2016/10/17/13/51/navy-blue-1747663_1280.jpg'),
      hasNewBadge: true,
      offer: '56% off',
    },
    {
      id: '#603126',
      title: 'Sunbrella Awning / Marine 46" Equate Cashmere 4709-0000',
      price: '$17.24 - $19.03',
      image: require('https://cdn.pixabay.com/photo/2016/10/17/13/53/velvet-1747666_1280.jpg'),
      hasPlusBadge: true,
    },
    {
      id: '#603127',
      title: 'Sunbrella Awning / Marine 46" Equate Cashmere 4709-0000',
      price: '$17.24 - $19.03',
      image: require('https://cdn.pixabay.com/photo/2016/10/17/13/51/navy-blue-1747663_1280.jpg'),
      hasNewBadge: true,
    },
    {
      id: '#603128',
      title: 'Sunbrella Awning / Marine 46" Equate Cashmere 4709-0000',
      price: '$17.24 - $19.03',
      image: require('https://cdn.pixabay.com/photo/2017/08/21/22/30/red-2667172_1280.jpg'),
    },
    {
      id: '#603125',
      title: 'Sunbrella Awning / Marine 46" Equate Cashmere 4709-0000',
      price: '$1,000 - $1,000',
      image: require('https://cdn.pixabay.com/photo/2016/10/17/13/53/velvet-1747666_1280.jpg'),
      hasPlusBadge: true,
    },
    {
      id: '#603126',
      title: 'Sunbrella Awning / Marine 46" Equate Cashmere 4709-0000',
      price: '$17.24 - $19.03',
      image: require('https://cdn.pixabay.com/photo/2016/10/17/13/51/navy-blue-1747663_1280.jpg'),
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

  const movetoMaterialProduct = (item: any) => {
    router.push({ pathname: '/materialproduct', params: item });
  };

  return (
    <SafeAreaView style={dynamicStyles.safeArea} edges={['top']}>
      <Text style={dynamicStyles.header}>Shop Products</Text>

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
                <ProductCard {...item} flag={false} />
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
  });
