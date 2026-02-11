import { Header } from '@/src/components/ui/Header';
import { typography, margin, padding, useTheme } from '@glen-raven/ui/themes';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ProductCard from '@/src/components/ui/dashboardscreencomponent/ProductCard';
import { useRouter, useLocalSearchParams } from 'expo-router';

const { fontSize, fontWeight } = typography;

export default function FabricView() {
    const params = useLocalSearchParams();
    const { colors } = useTheme();
    const dynamicStyles = styles(colors);
    const router = useRouter();
    const recommendedData = [
        {
            id: '#603125',
            title: 'Sunbrella Awning / Marine 46" Equate Cashmere 4709-0000',
            price: '$1,000 - $1,000',
            image: { uri: 'https://cdn.pixabay.com/photo/2023/01/24/21/59/material-7742102_1280.jpg' },
            hasPlusBadge: true,
            // offer: '56% off',
        },
        {
            id: '#603126',
            title: 'Sunbrella Awning / Marine 46" Equate Cashmere 4709-0000',
            price: '$17.24 - $19.03',
            image: { uri: 'https://cdn.pixabay.com/photo/2020/06/04/17/29/fabric-5259748_1280.jpg' },
            hasPlusBadge: true,
        },
        {
            id: '#603127',
            title: 'Sunbrella Awning / Marine 46" Equate Cashmere 4709-0000',
            price: '$17.24 - $19.03',
            image: { uri: 'https://cdn.pixabay.com/photo/2020/06/04/17/25/fabric-5259707_1280.jpg' },
            hasNewBadge: true,
        },
        {
            id: '#603128',
            title: 'Sunbrella Awning / Marine 46" Equate Cashmere 4709-0000',
            price: '$17.24 - $19.03',
            image: { uri: 'https://cdn.pixabay.com/photo/2020/06/04/17/21/fabric-5259684_1280.jpg' },
        },
        {
            id: '#603125',
            title: 'Sunbrella Awning / Marine 46" Equate Cashmere 4709-0000',
            price: '$1,000 - $1,000',
            image: { uri: 'https://cdn.pixabay.com/photo/2020/06/04/17/29/fabric-5259748_1280.jpg' },
            hasPlusBadge: true,
        },
        {
            id: '#603126',
            title: 'Sunbrella Awning / Marine 46" Equate Cashmere 4709-0000',
            price: '$17.24 - $19.03',
            image: { uri: 'https://cdn.pixabay.com/photo/2020/06/04/17/29/fabric-5259748_1280.jpg' },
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


    return (
        <SafeAreaView style={dynamicStyles.safeArea} edges={['top']}>
            <Header
                title={`${params?.title}`}
                onBack={() => {
                    router.back();
                }}
                onRightPress={() => { }}
            />

            <ScrollView
                style={dynamicStyles.container}
                showsVerticalScrollIndicator={false}
            >

                <View style={dynamicStyles.productsHeaderRow}>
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
            marginLeft: margin['2xl']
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
