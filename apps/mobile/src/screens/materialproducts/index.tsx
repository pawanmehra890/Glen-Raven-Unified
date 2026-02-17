import { Header } from '@/src/components/ui/Header';
import { useTheme, useResponsive } from '@glen-raven/ui/themes';
import { Filter } from '@/assets/icons';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Image,
  ScrollView,
  PixelRatio,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import ProductCard from '@/src/components/ui/dashboardscreencomponent/ProductCard';

function rs(value: number, scale: number): number {
  return PixelRatio.roundToNearestPixel(value * scale);
}

interface CategoryItem {
  title: string;
  image: any;
}

interface Props {
  data: CategoryItem[];
  onPressItem?: (item: CategoryItem) => void;
}

export default function MaterialProductScreen() {
  const item = useLocalSearchParams();
  const router = useRouter();
  const { colors, responsive } = useTheme();
  const { isTablet, suggestedColumns } = useResponsive();
  const scale = responsive?.scaleFactor ?? 1;
  const itemSize = isTablet ? rs(90, scale) : 65;
  const spacing = isTablet ? rs(20, scale) : 16;
  const gridItemWidthPercent = 100 / suggestedColumns;
  const dynamicStyles = styles(colors, responsive, { itemSize, spacing });
  const categories = [
    {
      title: `${item.title} Fabric`,
      image: require('@/assets/images/shop_product_01img.jpg'),
    },
    {
      title: `${item.title} hardware`,
      image: require('@/assets/images/shop_product_02img.jpg'),
    },
    {
      title: `Thread  for ${item.title}`,
      image: require('@/assets/images/shop_product_03img.jpg'),
    },
    {
      title: `${item.title} cleaner `,
      image: require('@/assets/images/shop_product_04img.jpg'),
    },
    {
      title: `${item.title} Ferrari  `,
      image: require('@/assets/images/shop_product_04img.jpg'),
    },
  ];

  const recommendedData = [
    {
      id: '#603125',
      title: 'Sunbrella Awning / Marine 46" Equate Cashmere 4709-0000',
      price: '$1,000 - $1,000',
      image:
        'https://cdn.pixabay.com/photo/2017/08/21/22/30/red-2667172_1280.jpg',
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
        'https://cdn.pixabay.com/photo/2020/06/04/17/20/fabric-5259680_1280.jpg',
      hasNewBadge: true,
    },
    {
      id: '#603128',
      title: 'Sunbrella Awning / Marine 46" Equate Cashmere 4709-0000',
      price: '$17.24 - $19.03',
      image:
        'https://cdn.pixabay.com/photo/2020/06/04/17/21/fabric-5259683_1280.jpg',
      hasNewBadge: true,
    },
    {
      id: '#603125',
      title: 'Sunbrella Awning / Marine 46" Equate Cashmere 4709-0000',
      price: '$1,000 - $1,000',
      image:
        'https://cdn.pixabay.com/photo/2016/10/17/13/51/navy-blue-1747663_1280.jpg',
      hasNewBadge: true,
    },
    {
      id: '#603126',
      title: 'Sunbrella Awning / Marine 46" Equate Cashmere 4709-0000',
      price: '$17.24 - $19.03',
      image:
        'https://cdn.pixabay.com/photo/2020/06/04/17/25/fabric-5259707_1280.jpg',
      hasNewBadge: true,
      offer: '56% off',
    },
  ];

  const renderItem = ({ item: catItem }: { item: CategoryItem }) => (
    <TouchableOpacity
      style={dynamicStyles.itemContainer}
      activeOpacity={0.8}
      //   onPress={() => onPressItem?.(catItem)}
    >
      <Image source={catItem.image} style={dynamicStyles.image} />
      <Text style={dynamicStyles.title} numberOfLines={2}>
        {catItem.title}
      </Text>
    </TouchableOpacity>
  );
  return (
    <SafeAreaView style={dynamicStyles.safeArea} edges={['top']}>
      <ScrollView
        style={dynamicStyles.container}
        showsVerticalScrollIndicator={false}
      >
        <Header
          title={`Shop ${item.title}`}
          onBack={() => {
            router.back();
          }}
          onRightPress={() => {}}
        />
        <View style={dynamicStyles.productsHeaderRow}>
          <FlatList
            data={categories}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(_, index) => index.toString()}
            renderItem={renderItem}
            contentContainerStyle={dynamicStyles.listContent}
            snapToInterval={itemSize + spacing}
            decelerationRate="fast"
            style={{ marginRight: responsive?.margin?.xl ?? 20 }}
          />
          <View style={dynamicStyles.shopbytext}>
            <Text style={dynamicStyles.sectionTitle}>Shop {item.title}</Text>
            <Filter />
          </View>
          {/* <View></View> */}

          <View style={dynamicStyles.recommendedGrid}>
            {recommendedData.map((recItem, index) => (
              <View
                key={index}
                style={[
                  dynamicStyles.gridItem,
                  { width: `${gridItemWidthPercent}%` },
                ]}
              >
                <ProductCard {...recItem} flag={false} />
              </View>
            ))}
          </View>
        </View>
        <View style={{ height: 50 }}></View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = (
  colors: any,
  r: any,
  dims?: { itemSize: number; spacing: number }
) => {
  const itemSize = dims?.itemSize ?? 65;
  const spacing = dims?.spacing ?? 16;
  return StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: colors['app-bg'],
      marginBottom: r?.margin?.xl ?? 24,
    },
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    header: {
      fontSize: r?.typography?.fontSize?.['2xl'] ?? 20,
      fontWeight: r?.typography?.fontWeight?.medium ?? '500',
      textAlign: 'center',
      marginBottom: r?.margin?.lg ?? 16,
      marginTop: r?.margin?.lg ?? 16,
    },
    sectionTitle: {
      fontSize: r?.typography?.fontSize?.lg ?? 18,
      fontWeight: r?.typography?.fontWeight?.medium ?? '500',
      marginBottom: r?.margin?.lg ?? 16,
      marginTop: r?.margin?.['2xl'] ?? 24,
    },
    productsHeaderRow: {
      paddingLeft: r?.padding?.xl ?? 20,
    },
    shopbytext: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginRight: r?.margin?.xl ?? 20,
      alignItems: 'center',
    },
    recommendedGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      paddingRight: r?.padding?.md ?? 12,
      paddingHorizontal: r?.padding?.xs ?? 4,
      justifyContent: 'space-between',
    },
    gridItem: {
      paddingHorizontal: r?.padding?.xs ?? 4,
    },
    wrapper: {
      marginTop: 16,
    },
    listContent: {},
    itemContainer: {
      width: itemSize,
      alignItems: 'center',
      marginRight: spacing,
    },
    image: {
      width: itemSize,
      height: itemSize,
      borderRadius: itemSize / 2,
      resizeMode: 'cover',
      backgroundColor: '#eee',
    },
    title: {
      marginTop: 8,
      fontSize: r?.typography?.fontSize?.base ?? 16,
      textAlign: 'center',
      color: '#0B1C48',
      fontWeight: r?.typography?.fontWeight?.medium ?? '500',
    },
  });
};
