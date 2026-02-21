import React, { useState, useMemo } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  TextInput,
  ScrollView,
  FlatList,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme, useResponsive } from '@glen-raven/ui/themes';
import { padding, margin, borderRadius, typography } from '@glen-raven/ui';

// --- Mock Data ---
const { fontSize, fontWeight } = typography;

const MOCK_DATA = {
  RECENT_SEARCHES: [
    {
      id: '1',
      label: 'Sunbrella wining Black fabric',
      image: {
        uri: 'https://cdn.pixabay.com/photo/2020/06/04/17/25/fabric-5259707_1280.jpg',
      },
    },
    {
      id: '2',
      label: 'Some hardware name',
      image: {
        uri: 'https://cdn.pixabay.com/photo/2020/06/04/17/29/fabric-5259748_1280.jpg',
      },
    },
    {
      id: '3',
      label: 'Single Line Name',
      image: {
        uri: 'https://cdn.pixabay.com/photo/2020/06/04/17/21/fabric-5259684_1280.jpg',
      },
    },
    {
      id: '4',
      label: 'Some hardware name',
      image: {
        uri: 'https://cdn.pixabay.com/photo/2020/06/04/17/25/fabric-5259707_1280.jpg',
      },
    },
  ],
  SHOP_BY_MARKET: [
    {
      id: '1',
      title: 'Designer and workrooms',
      image: require('@/assets/images/frame_first.jpg'),
    },
    {
      id: '2',
      title: 'Awning',
      image: require('@/assets/images/frame_sec.jpg'),
    },
    {
      id: '3',
      title: 'Upholstery',
      image: require('@/assets/images/frame_thired.jpg'),
    },
    {
      id: '4',
      title: 'Marine',
      image: require('@/assets/images/frame_first.jpg'),
    },
    {
      id: '5',
      title: 'Shade Sail',
      image: require('@/assets/images/frame_sec.jpg'),
    },
  ],
  DISCOVER_MORE: [
    'Awning',
    'Clear Vinly',
    'Grommets',
    'Shade Sails',
    'Upholstery',
    'Zippers',
    'Marine Hardware',
    'Tools',
    'Trim and Cord',
    'Cleaners',
  ],
  SEARCH_RESULTS: [
    {
      id: '1',
      title: 'Sunbrella ‘45 yards’ black fabric',
      image: {
        uri: 'https://cdn.pixabay.com/photo/2020/06/04/17/29/fabric-5259748_1280.jpg',
      },
    },
    {
      id: '2',
      title: 'Sunbrella ‘45 yards’ White fabric',
      image: {
        uri: 'https://cdn.pixabay.com/photo/2020/06/04/17/29/fabric-5259748_1280.jpg',
      },
    },
    {
      id: '3',
      title: 'Sunbrella ‘45 yards’ Yellow fabric',
      image: {
        uri: 'https://cdn.pixabay.com/photo/2020/06/04/17/25/fabric-5259707_1280.jpg',
      },
    },
    {
      id: '4',
      title: 'Sunbrella ‘45 yards’ Neon fabric',
      image: {
        uri: 'https://cdn.pixabay.com/photo/2020/06/04/17/29/fabric-5259748_1280.jpg',
      },
    },
  ],
};

const SearchHeader = ({
  value,
  onChangeText,
  onBack,
  onClear,
}: {
  value: string;
  onChangeText: (t: string) => void;
  onBack: () => void;
  onClear: () => void;
}) => {
  const { colors, responsive } = useTheme();
  const { isTablet, width } = useResponsive();
  const iconSize = responsive?.iconSize?.md ?? 20;
  const styles = makeStyles(colors, responsive, { isTablet, width });

  return (
    <View style={styles.headerContainer}>
      <TouchableOpacity onPress={onBack} style={styles.backButton}>
        <Ionicons
          name="arrow-back"
          size={24}
          color={colors['app-primary-dark']}
        />
      </TouchableOpacity>
      <View style={styles.searchBarWrapper}>
        <Ionicons
          name="search-outline"
          size={iconSize}
          color={colors['app-primary-dark']}
          style={styles.searchIcon}
        />
        <TextInput
          style={styles.searchInput}
          placeholder="Search Products .."
          placeholderTextColor="#9CA3AF"
          value={value}
          onChangeText={onChangeText}
          autoFocus
        />
        {value.length > 0 ? (
          <TouchableOpacity onPress={onClear}>
            <Ionicons
              name="close-outline"
              size={24}
              color={colors['app-primary-dark']}
            />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity>
            <Ionicons
              name="mic-outline"
              size={24}
              color={colors['app-primary-dark']}
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const SectionHeader = ({
  title,
  rightLabel,
  onRightPress,
}: {
  title: string;
  rightLabel?: string;
  onRightPress?: () => void;
}) => {
  const { colors, responsive } = useTheme();
  const { isTablet, width } = useResponsive();
  const styles = makeStyles(colors, responsive, { isTablet, width });
  return (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {rightLabel && (
        <TouchableOpacity onPress={onRightPress}>
          <Text style={styles.sectionRightLabel}>{rightLabel}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const SearchProduct = () => {
  const { colors, responsive } = useTheme();
  const { isTablet, width } = useResponsive();
  const styles = makeStyles(colors, responsive, { isTablet, width });
  const router = useRouter();

  const [searchQuery, setSearchQuery] = useState('');
  const [hasRecentSearches, setHasRecentSearches] = useState(true); // Toggle for demo

  const filteredResults = useMemo(() => {
    if (!searchQuery) return [];
    return MOCK_DATA.SEARCH_RESULTS.filter(item =>
      item.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const renderHighlightText = (text: string, highlight: string) => {
    if (!highlight.trim()) return <Text style={styles.resultText}>{text}</Text>;
    const parts = text.split(new RegExp(`(${highlight})`, 'gi'));
    return (
      <Text style={styles.resultText}>
        {parts.map((part, i) =>
          part.toLowerCase() === highlight.toLowerCase() ? (
            <Text key={i} style={styles.highlightText}>
              {part}
            </Text>
          ) : (
            <Text key={i}>{part}</Text>
          )
        )}
      </Text>
    );
  };

  const renderContent = () => {
    if (searchQuery.length > 0) {
      return (
        <FlatList
          data={filteredResults}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.resultItem}
              onPress={() =>
                router.push({
                  pathname: '/productlist',
                  params: { q: item.title },
                })
              }
            >
              <Image source={item.image} style={styles.resultImage} />
              <View style={styles.resultTextContainer}>
                {renderHighlightText(item.title, searchQuery)}
              </View>
              <Ionicons
                name="arrow-forward-outline"
                size={20}
                color="#000"
                style={{ transform: [{ rotate: '-45deg' }] }}
              />
            </TouchableOpacity>
          )}
          contentContainerStyle={styles.resultsList}
        />
      );
    }

    return (
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {hasRecentSearches && (
          <View style={styles.sectionContainer}>
            <SectionHeader
              title="Recent Searches"
              rightLabel="Clear search"
              onRightPress={() => setHasRecentSearches(false)}
            />
            <FlatList
              data={MOCK_DATA.RECENT_SEARCHES}
              horizontal
              showsHorizontalScrollIndicator={false}
              keyExtractor={item => item.id}
              renderItem={({ item }) => (
                <TouchableOpacity style={styles.recentItem}>
                  <View style={styles.recentImageContainer}>
                    <Image source={item.image} style={styles.recentImage} />
                  </View>
                  <Text style={styles.recentLabel} numberOfLines={2}>
                    {item.label}
                  </Text>
                </TouchableOpacity>
              )}
              contentContainerStyle={styles.recentList}
            />
          </View>
        )}

        <View style={styles.sectionContainer}>
          <SectionHeader title="Shop By Market" />
          <View style={styles.marketGrid}>
            {MOCK_DATA.SHOP_BY_MARKET.map(item => (
              <TouchableOpacity key={item.id} style={styles.marketCard}>
                <Image source={item.image} style={styles.marketImage} />
                <Text style={styles.marketTitle}>{item.title}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.sectionContainer}>
          <SectionHeader title="Discover More" />
          <View style={styles.chipsContainer}>
            {MOCK_DATA.DISCOVER_MORE.map((chip, index) => (
              <TouchableOpacity key={index} style={styles.chip}>
                <Text style={styles.chipText}>{chip}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <SearchHeader
        value={searchQuery}
        onChangeText={setSearchQuery}
        onBack={() => router.back()}
        onClear={() => setSearchQuery('')}
      />
      {renderContent()}
    </SafeAreaView>
  );
};

export default SearchProduct;

const makeStyles = (
  colors: any,
  r: any,
  opts?: { isTablet?: boolean; width?: number }
) => {
  const { isTablet, width = 393 } = opts ?? {};
  const cols = isTablet ? 4 : 3;
  const marketCardWidth = (width - (r?.padding?.lg ?? 16) * 2 - 16) / cols;
  const recentItemWidth = isTablet ? 100 : 80;
  const recentImageSize = isTablet ? 88 : 70;
  return StyleSheet.create({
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
      fontSize: r?.typography?.fontSize?.base ?? 16,
      color: '#000',
    },
    scrollContent: {
      paddingBottom: padding['2xl'],
    },
    sectionContainer: {
      marginTop: margin.xl,
    },
    sectionHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: padding.xl,
      marginBottom: margin.md,
    },
    sectionTitle: {
      fontSize: isTablet
        ? (r?.typography?.fontSize?.lg ?? 18)
        : (r?.typography?.fontSize?.base ?? 16),
      fontWeight: r?.typography?.fontWeight?.bold ?? '700',
      color: colors['app-primary'],
    },
    sectionRightLabel: {
      fontSize: r?.typography?.fontSize?.sm ?? 14,
      color: colors['trivantage-bg'],
      fontWeight: fontWeight.medium,
    },
    recentList: {
      paddingLeft: padding.xl,
      gap: 12,
    },
    recentItem: {
      width: recentItemWidth,
      alignItems: 'center',
    },
    recentImageContainer: {
      width: recentImageSize,
      height: recentImageSize,
      borderRadius: recentImageSize / 2,
      backgroundColor: '#F3F4F6',
      overflow: 'hidden',
      marginBottom: margin.xs,
    },
    recentImage: {
      width: '100%',
      height: '100%',
    },
    recentLabel: {
      fontSize: isTablet
        ? (r?.typography?.fontSize?.sm ?? 14)
        : (r?.typography?.fontSize?.xs ?? 12),
      textAlign: 'center',
      color: '#374151',
    },
    marketGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      paddingHorizontal: r?.padding?.lg ?? 16,
      gap: 8,
    },
    marketCard: {
      width: marketCardWidth,
      marginBottom: r?.margin?.md ?? 12,
      alignItems: 'center',
    },
    marketImage: {
      width: '100%',
      height: isTablet ? 130 : 90,
      borderRadius: borderRadius.md,
      backgroundColor: '#F3F4F6',
    },
    marketTitle: {
      marginTop: r?.margin?.xs ?? 4,
      fontSize: isTablet
        ? (r?.typography?.fontSize?.sm ?? 14)
        : (r?.typography?.fontSize?.xs ?? 12),
      textAlign: 'center',
      color: '#374151',
      fontWeight: r?.typography?.fontWeight?.medium ?? '500',
    },
    chipsContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      paddingHorizontal: padding.xl,
      gap: 8,
    },
    chip: {
      backgroundColor: '#F3F4F6',
      paddingHorizontal: padding.md,
      paddingVertical: padding.xs,
      borderRadius: borderRadius.lg,
    },
    chipText: {
      fontSize: isTablet
        ? (r?.typography?.fontSize?.sm ?? 14)
        : (r?.typography?.fontSize?.xs ?? 12),
      color: '#4B5563',
    },
    resultsList: {
      paddingHorizontal: padding.xl,
      paddingTop: padding.md,
    },
    resultItem: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: padding.md,
      borderBottomWidth: 1,
      borderBottomColor: '#F3F4F6',
    },
    resultImage: {
      width: 40,
      height: 40,
      borderRadius: borderRadius.md,
      marginRight: margin.md,
    },
    resultTextContainer: {
      flex: 1,
    },
    resultText: {
      fontSize: r?.typography?.fontSize?.sm ?? 14,
      color: '#9CA3AF',
    },
    highlightText: {
      fontWeight: r?.typography?.fontWeight?.bold ?? '700',
      color: '#000',
    },
  });
};
