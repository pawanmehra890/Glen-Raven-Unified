import { Header } from '@/src/components/ui/Header';
import { typography, margin, padding, useTheme } from '@glen-raven/ui/themes';
import { Filter } from '@/assets/icons';
import { View, Text, StyleSheet, FlatList, Dimensions, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import ProductCard from '@/src/components/ui/dashboardscreencomponent/ProductCard';
const { width } = Dimensions.get('window');

interface CategoryItem {
    title: string;
    image: any;
}

interface Props {
    data: CategoryItem[];
    onPressItem?: (item: CategoryItem) => void;
}

const { fontSize, fontWeight, lineHeight } = typography;
const ITEM_SIZE = 90;
const SPACING = 16;

export default function MaterialProductScreen() {
    const item = useLocalSearchParams();
    const router = useRouter();
    const { colors } = useTheme();
    const dynamicStyles = styles(colors);
    const categories = [
        { title: 'Awning Fabric', image: require('@/assets/images/shop_product_01img.jpg') },
        { title: 'Awning hardware', image: require('@/assets/images/shop_product_02img.jpg') },
        { title: 'Thread  for Awning', image: require('@/assets/images/shop_product_03img.jpg') },
        { title: 'Awning cleaner ', image: require('@/assets/images/shop_product_04img.jpg') },
        { title: 'Serge Ferrari  ', image: require('@/assets/images/shop_product_04img.jpg') },
    ];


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
            hasNewBadge: true,
        },
        {
            id: '#603125',
            title: 'Sunbrella Awning / Marine 46" Equate Cashmere 4709-0000',
            price: '$1,000 - $1,000',
            image: require('@/assets/images/Product_03.png'),
            hasNewBadge: true,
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



    return (
        <SafeAreaView style={dynamicStyles.safeArea} edges={['top']}    >
            <ScrollView style={dynamicStyles.container} showsVerticalScrollIndicator={false}>
                <Header
                    title={`Shop ${item.title}`}
                    onBack={() => { router.back() }}
                    // rightIcon={<View style={{ width: 40 }} />}
                    onRightPress={() => { }}
                />


                <View style={dynamicStyles.productsHeaderRow}>
                    {/* <FlatList
                        data={categories}
                        numColumns={2}
                        style={{ marginRight: margin.md }}
                        scrollEnabled={false}
                        keyExtractor={(item) => item.title}
                        renderItem={({ item }) => (
                            <CategoryCard title={item.title} image={item.image} onPress={() => { }} />
                        )}
                    /> */}

                    {/* <WideBannerCard
                        title="Designer and workrooms"
                        image={require('@/assets/images/shop_product_05img.jpg')}
                    /> */}

                    <View style={dynamicStyles.shopbytext}>
                        <Text style={dynamicStyles.sectionTitle}>Shop {item.title}</Text>
                        <Filter />
                    </View>
                    <View>
                    </View>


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

    wrapper: {
        marginTop: 16,
    },
    listContent: {
        paddingHorizontal: 16,
    },
    itemContainer: {
        width: ITEM_SIZE,
        alignItems: 'center',
        marginRight: SPACING,
    },
    image: {
        width: ITEM_SIZE,
        height: ITEM_SIZE,
        borderRadius: ITEM_SIZE / 2, // makes it circular
        resizeMode: 'cover',
        backgroundColor: '#eee',
    },
    title: {
        marginTop: 8,
        fontSize: 13,
        textAlign: 'center',
        color: '#0B1C48', // dark navy like in UI
        fontWeight: '600',
    },
});


