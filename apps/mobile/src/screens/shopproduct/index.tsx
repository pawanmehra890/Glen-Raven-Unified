import { typography, margin, padding, useTheme } from '@glen-raven/ui/themes';
import { Filter } from '@/assets/icons';
import { View, Text, StyleSheet, FlatList, ScrollView } from 'react-native';
import CategoryCard from './CategoryCard';
import WideBannerCard from './WideBannerCard';
import FilterChip from './FilterChip';
import { SafeAreaView } from 'react-native-safe-area-context';
import ProductCard from '@/src/components/ui/dashboardscreencomponent/ProductCard';
import { useRouter } from 'expo-router';

const categories = [
    { title: 'Awning', image: require('@/assets/images/shop_product_01img.jpg') },
    { title: 'Upholstery', image: require('@/assets/images/shop_product_02img.jpg') },
    { title: 'Marine', image: require('@/assets/images/shop_product_03img.jpg') },
    { title: 'Shade Sail', image: require('@/assets/images/shop_product_04img.jpg') },
];

const { fontSize, fontWeight } = typography;

interface ShopScreenProps {
    isGuest?: boolean;
}

export default function ShopScreen({ isGuest = false }: ShopScreenProps) {
    const { colors } = useTheme();
    const dynamicStyles = styles(colors);
    const router = useRouter();
    const recommendedData = [
        {
            id: '#603125',
            title: 'Sunbrella Awning / Marine 46" Equate Cashmere 4709-0000',
            price: '$1,000 - $1,000',
            image: require('@/assets/images/Product_03.png'),
            hasNewBadge: true,
            offer: '56% off',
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
            hasNewBadge: true,
        },
        {
            id: '#603128',
            title: 'Sunbrella Awning / Marine 46" Equate Cashmere 4709-0000',
            price: '$17.24 - $19.03',
            image: require('@/assets/images/Product_06.png'),
        },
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
            hasNewBadge: true,
            offer: '56% off',
        },

    ];

    const movetoMaterialProduct = (item: any) => {
        router.push({ pathname: '/materialproduct', params: item });
    }

    return (
        <SafeAreaView style={dynamicStyles.safeArea} edges={['top']}    >
            <ScrollView style={dynamicStyles.container} showsVerticalScrollIndicator={false}>
                <Text style={dynamicStyles.header}>Shop Products</Text>

                <Text style={dynamicStyles.sectionTitle}>Shop By Market</Text>
                <View style={dynamicStyles.productsHeaderRow}>
                    <FlatList
                        data={categories}
                        numColumns={2}
                        style={{ marginRight: margin.md }}
                        scrollEnabled={false}
                        keyExtractor={(item) => item.title}
                        renderItem={({ item }) => (
                            <CategoryCard title={item.title} image={item.image} onPress={() => movetoMaterialProduct(item)} />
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
                    <View>
                        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 10 }}>
                            <FilterChip label="All" active />
                            <FilterChip label="Fabric" />
                            <FilterChip label="Hardware" />
                            <FilterChip label="Trim & Cord" />
                            <FilterChip label="Clean, Protect Adhere" />
                        </ScrollView>
                    </View>


                    <View style={dynamicStyles.recommendedGrid}>
                        {recommendedData.map((item, index) => (
                            <View key={index} style={dynamicStyles.gridItem}>
                                <ProductCard {...item} flag={false} isGuest={isGuest} />
                            </View>
                        ))}
                    </View>
                </View>
                <View style={{ height: 50 }}></View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = (colors: any) => StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: colors['app-bg'],
        marginBottom: margin.xl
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
    sectionTitle: {
        fontSize: fontSize.lg,
        fontWeight: fontWeight.medium,
        marginBottom: margin.lg,
        marginTop: margin['2xl'],
        marginHorizontal: margin.xl
    },
    productsHeaderRow: {
        paddingLeft: padding.xl,
    },
    shopbytext: {
        flexDirection: 'row', justifyContent: 'space-between',
        marginRight: margin.xl, alignItems: 'center'
    },
    recommendedGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        paddingRight: padding.md,
        justifyContent: 'space-between',
        marginTop: margin.xl
    },
    gridItem: {
        width: '50%',
    },
});
