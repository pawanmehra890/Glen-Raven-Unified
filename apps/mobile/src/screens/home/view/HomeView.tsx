import HomeHeader from '@/src/screens/dashboardScreen/HomeHeader';
import PromoCarousel from '@/src/screens/dashboardScreen/PromoCarousel';
import WideBanner from '@/src/screens/dashboardScreen/WideBanner';
import ProductCard from '@/src/screens/dashboardScreen/ProductCard'
import MembershipCard from '@/src/screens/dashboardScreen/MembershipCard'
import CategoryCard from '@/src/screens/dashboardScreen/CategoryCard'
import { typography, padding, margin } from '@glen-raven/ui';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { useTheme } from '@glen-raven/ui/themes';
import { SafeAreaView } from 'react-native-safe-area-context';

const { fontSize, fontWeight, lineHeight, } = typography;

const HomeView: React.FC = () => {
    const { colors } = useTheme();
    const dynamicStyles = styles(colors);
    const carouselList = [
        {
            label: "Winter Sale is Live",
            description: "Enjoy up to 50% off on selected winter collections for a limited time.",
            imageUrl: "https://example.com/images/winter-sale.jpg",
            date: "2026-01-10"
        },
        {
            label: "New Arrivals",
            description: "Check out the latest trends added to our store this week.",
            imageUrl: "https://example.com/images/new-arrivals.jpg",
            date: "2026-01-15"
        },
        {
            label: "Exclusive Member Offer",
            description: "Members get early access to exclusive deals and premium products.",
            imageUrl: "https://example.com/images/member-offer.jpg",
            date: "2026-01-20"
        },

    ];

    const continueShoppingData = [
        {
            id: '#503125',
            title: 'Sunbrella Awning / Marine 46" Equate Cashmere 4709-0000',
            price: '$17.24 - $19.03 /yard',
            image: require('@/assets/images/Product_01.png'),
            hasPlusBadge: true,
        },
        {
            id: '#503126',
            title: 'Sunbrella Awning / Marine 46" Equate Cashmere 4709-0000',
            price: '$17.24 - $19.03 /yard',
            image: require('@/assets/images/Product_02.png'),
        },
        {
            id: '#503125',
            title: 'Sunbrella Awning / Marine 46" Equate Cashmere 4709-0000',
            price: '$17.24 - $19.03 /yard',
            image: require('@/assets/images/Product_01.png'),
            hasPlusBadge: true,
        },
        {
            id: '#503126',
            title: 'Sunbrella Awning / Marine 46" Equate Cashmere 4709-0000',
            price: '$17.24 - $19.03 /yard',
            image: require('@/assets/images/Product_01.png'),
        }
    ];

    const recommendedData = [
        {
            id: '#603125',
            title: 'Sunbrella Awning / Marine 46" Equate Cashmere 4709-0000',
            price: '$1,000 - $1,000 /unit',
            image: require('@/assets/images/Product_03.png'),
            hasPlusBadge: true,
        },
        {
            id: '#603126',
            title: 'Sunbrella Awning / Marine 46" Equate Cashmere 4709-0000',
            price: '$17.24 - $19.03 /yard',
            image: require('@/assets/images/Product_04.png'),
            hasPlusBadge: true,
        },
        {
            id: '#603127',
            title: 'Sunbrella Awning / Marine 46" Equate Cashmere 4709-0000',
            price: '$17.24 - $19.03 /yard',
            image: require('@/assets/images/Product_05.png'),
            hasNewArrivalBadge: true,
        },
        {
            id: '#603128',
            title: 'Sunbrella Awning / Marine 46" Equate Cashmere 4709-0000',
            price: '$17.24 - $19.03 /yard',
            image: require('@/assets/images/Product_06.png'),
        }
    ];

    return (
        <SafeAreaView style={dynamicStyles.safeArea} edges={['top']}>
            <ScrollView style={dynamicStyles.container} contentContainerStyle={dynamicStyles.contentContainer} showsVerticalScrollIndicator={false}>
                <HomeHeader />
                <PromoCarousel carouselList={carouselList} />
                <View style={dynamicStyles.sectionHeader}>
                    <Text style={dynamicStyles.sectionTitle}>Continue shopping</Text>
                </View>
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={dynamicStyles.horizontalScroll}>
                    {continueShoppingData.map((item, index) => (
                        <ProductCard key={index} {...item} flag={true} />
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
                        image={require('@/assets/images/frame_sec.jpg')} />
                    <CategoryCard
                        title="Marine Vinyls"
                        subtitle="Find the best here"
                        badgeText="Trivantage Plus"
                        image={require('@/assets/images/frame_thired.jpg')} />
                </View>

                <View style={[dynamicStyles.sectionHeader, { marginTop: 20 }]}>
                    <Text style={dynamicStyles.sectionTitle}>Recommended for you</Text>
                    <TouchableOpacity>
                        <Text style={dynamicStyles.seeAllText}>see all</Text>
                    </TouchableOpacity>
                </View>

                <View style={dynamicStyles.recommendedGrid}>
                    {recommendedData.map((item, index) => (
                        <View key={index} style={dynamicStyles.gridItem}>
                            <ProductCard {...item} flag={false} />
                        </View>
                    ))}
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = (colors: any) => StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: colors['app-bg'],
    },
    container: {
        flex: 1,
        backgroundColor: colors['app-bg'],
    },
    contentContainer: {
        paddingBottom: 100,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: '5%',
        marginTop: 15,
        marginBottom: 15,
    },
    sectionTitle: {
        fontSize: fontSize.base,
        fontWeight: fontWeight.medium,
        color: colors['app-primary'],
    },
    seeAllText: {
        fontSize: fontSize.sm,
        color: colors['app-primary'],
    },
    horizontalScroll: {
        paddingHorizontal: padding.md,
        paddingBottom: padding.md,
    },
    categoryRow: {
        flexDirection: 'row',
        paddingHorizontal: '5%',
        gap: 10,
        marginTop: margin.md,
    },
    recommendedGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        paddingHorizontal: padding.md,
        // gap: 10,
        justifyContent: 'space-between',
    },
    gridItem: {
        width: '50%',
        // marginBottom: 20,
    },
    loadingContainer: {
        alignItems: 'center',
        paddingVertical: padding.md,
    },
    loadingText: {
        color: colors.tertiary,
        fontSize: fontSize.sm,
    }
});

export default HomeView;
