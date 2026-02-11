import { useState } from 'react';
import {
    StyleSheet,
    View,
    TextInput,
    TouchableOpacity,
    FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@glen-raven/ui/themes';
import { typography, padding, margin, borderRadius } from '@glen-raven/ui';
import { Filter } from '@/assets/icons';
import ProductCard from '@/src/components/ui/dashboardscreencomponent/ProductCard';
import BottomSheet from '@/src/components/ui/BottomSheet';
import FilterBy from './components/FilterBy';

const { fontSize } = typography;

const MOCK_PRODUCTS = [
    {
        id: '#503125',
        title: 'Sunbrella Awning / Marine 46" Equate Cashmere 4709-0000',
        price: '$17.24 - $19.03',
        image: { uri: 'https://cdn.pixabay.com/photo/2023/01/24/21/59/material-7742102_1280.jpg' },
        hasPlusBadge: true,
    },
    {
        id: '#503126',
        title: 'Sunbrella Awning / Marine 46" Equate Cashmere 4709-0000',
        price: '$17.24 - $19.03',
        image: { uri: 'https://cdn.pixabay.com/photo/2020/06/04/17/25/fabric-5259707_1280.jpg' },
        hasPlusBadge: true,
    },
    {
        id: '#503127',
        title: 'Sunbrella Awning / Marine 46" Equate Cashmere 4709-0000',
        price: '$17.24 - $19.03',
        image: { uri: 'https://cdn.pixabay.com/photo/2020/06/04/17/29/fabric-5259748_1280.jpg' },
        hasPlusBadge: true,
    },
    {
        id: '#503128',
        title: 'Sunbrella Awning / Marine 46" Equate Cashmere 4709-0000',
        price: '$17.24 - $19.03',
        image: { uri: 'https://cdn.pixabay.com/photo/2020/06/04/17/21/fabric-5259684_1280.jpg' },
        hasPlusBadge: true,
    },
    {
        id: '#503129',
        title: 'Sunbrella Awning / Marine 46" Equate Cashmere 4709-0000',
        price: '$17.24 - $19.03',
        image: { uri: 'https://cdn.pixabay.com/photo/2023/01/24/21/59/material-7742102_1280.jpg' },
        hasPlusBadge: true,
    },
    {
        id: '#503130',
        title: 'Sunbrella Awning / Marine 46" Equate Cashmere 4709-0000',
        price: '$1,000',
        image: { uri: 'https://cdn.pixabay.com/photo/2014/10/24/08/31/fabric-500911_1280.jpg' },
        offer: '56% OFF',
        hasNewBadge: true,
    },
];

const ProductList = () => {
    const { colors } = useTheme();
    const styles = makeStyles(colors);
    const router = useRouter();
    const { q } = useLocalSearchParams();

    const [searchQuery, setSearchQuery] = useState((q as string) || '');
    const [isFilterOpen, setIsFilterOpen] = useState(false);

    const handleApplyFilters = (filters: any) => {
        console.log('Filters applied:', filters);
        setIsFilterOpen(false);
    };

    return (
        <SafeAreaView style={styles.safeArea} edges={['top']}>
            <View style={styles.headerContainer}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={colors['app-primary-dark']} />
                </TouchableOpacity>
                <View style={styles.searchBarWrapper}>
                    <Ionicons name="search-outline" size={20} color={colors['app-primary-dark']} style={styles.searchIcon} />
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Search Products .."
                        placeholderTextColor="#9CA3AF"
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                    />
                    {searchQuery.length > 0 && (
                        <TouchableOpacity onPress={() => setSearchQuery('')}>
                            <Ionicons name="close-outline" size={24} color={colors['app-primary-dark']} />
                        </TouchableOpacity>
                    )}
                </View>
                <TouchableOpacity onPress={() => setIsFilterOpen(true)} style={styles.filterButton}>
                    <Filter />
                </TouchableOpacity>
            </View>

            <FlatList
                data={MOCK_PRODUCTS}
                keyExtractor={(item) => item.id}
                numColumns={2}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.listContent}
                renderItem={({ item }) => (
                    <View style={styles.cardWrapper}>
                        <ProductCard
                            {...item}
                            flag={false}
                            onPress={() => router.push({ pathname: '/productdetails', params: { id: item.id } })}
                        />
                    </View>
                )}
            />

            <BottomSheet
                visible={isFilterOpen}
                onClose={() => setIsFilterOpen(false)}
                title="Filter By"
                maxHeightPct={0.9}
            >
                <FilterBy
                    onApply={handleApplyFilters}
                    onReset={() => console.log('Reset filters')}
                />
            </BottomSheet>
        </SafeAreaView>
    );
};

const makeStyles = (colors: any) => StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: colors['app-bg'],
    },
    headerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: padding.xl,
        paddingVertical: padding.md,
        gap: margin.md,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    searchBarWrapper: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F3F4F6',
        borderRadius: borderRadius.lg,
        paddingHorizontal: padding.md,
        height: 48,
    },
    searchIcon: {
        marginRight: margin.xs,
    },
    searchInput: {
        flex: 1,
        fontSize: fontSize.base,
        color: '#000',
    },
    filterButton: {
        width: 44,
        height: 44,
        justifyContent: 'center',
        alignItems: 'center',
    },
    listContent: {
        paddingHorizontal: padding.lg,
        paddingBottom: padding.xl,
    },
    cardWrapper: {
        width: '50%',
        padding: 4,
    },
});

export default ProductList;
