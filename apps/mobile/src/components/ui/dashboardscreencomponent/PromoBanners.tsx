import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { usePromoBannersQuery } from '@glen-raven/shared';
import type {
  PromoBanner,
  PromoBannerSection,
  CarouselSection,
  CarouselItem,
  GridItem,
} from '@glen-raven/shared';
import { margin, padding } from '@glen-raven/ui';
import { useTheme } from '@glen-raven/ui/themes';
import PromoCarousel from './PromoCarousel';

/** Key where login stores the auth response (including WCToken). Not modified by this component. */
const MOBILE_AUTH_RESPONSE_KEY = 'MOBILE_AUTH_RESPONSE';

/** Carousel item format expected by PromoCarousel */
export interface CarouselListItem {
  label: string;
  description: string;
  imageUrl: string;
  date: string;
}

/** Grid item ID → component type mapping. Extensible for future sections. */
const GRID_ITEM_COMPONENT_MAP = {
  card_new_fabric: 'wideBanner' as const,
  card_select_hardware: 'selectHardware' as const,
  card_marine_vinyls: 'marineVinyls' as const,
} as const;

type GridItemId = keyof typeof GRID_ITEM_COMPONENT_MAP;

interface PromoBannersProps {
  /** Called when grid data is ready; HomeView renders WideBanner/CategoryCard using this */
  onGridData?: (
    wideBannerData: GridItem | null,
    selectHardwareData: GridItem | null,
    marineVinylsData: GridItem | null
  ) => void;
}

/**
 * Fetches and renders promo banners (carousel) from /mobile/homescreen/promobanners.
 * Passes grid data to parent via onGridData for WideBanner/CategoryCard rendering in HomeView.
 */
const PromoBanners: React.FC<PromoBannersProps> = ({ onGridData }) => {
  const { colors } = useTheme();
  const [wcToken, setWcToken] = useState<string | null | undefined>(undefined);

  const [carouselData, setCarouselData] = useState<CarouselListItem[]>([]);

  useEffect(() => {
    AsyncStorage.getItem(MOBILE_AUTH_RESPONSE_KEY)
      .then(raw => {
        if (!raw) {
          setWcToken(null);
          return;
        }
        try {
          const data = JSON.parse(raw) as { WCToken?: string };
          setWcToken(data?.WCToken ?? null);
        } catch {
          setWcToken(null);
        }
      })
      .catch(() => setWcToken(null));
  }, []);

  const { data, isLoading, isError, error } = usePromoBannersQuery({
    logResponse: true,
    wcToken: wcToken === undefined ? undefined : wcToken,
  });

  // Extract and populate state from API response
  useEffect(() => {
    const promoData = data as PromoBanner | undefined;
    if (!promoData || !promoData.sections?.length) {
      setCarouselData([]);
      onGridData?.(null, null, null);
      return;
    }

    const sections = promoData.sections;
    let foundGrid = false;
    for (const section of sections as PromoBannerSection[]) {
      if (section.type === 'carousel') {
        const carouselSection = section as CarouselSection;
        const items: CarouselListItem[] = carouselSection.items.map(
          (item: CarouselItem) => ({
            label: item.title,
            description: item.subtitle ?? '',
            imageUrl: item.imageUrl,
            date: '',
          })
        );
        setCarouselData(items);
      }

      if (section.type === 'grid') {
        foundGrid = true;
        const gridSection = section as {
          type: 'grid';
          id: string;
          items: GridItem[];
        };
        let wb: GridItem | null = null;
        let sh: GridItem | null = null;
        let mv: GridItem | null = null;
        for (const item of gridSection.items) {
          const componentType = GRID_ITEM_COMPONENT_MAP[item.id as GridItemId];
          if (componentType === 'wideBanner') wb = item;
          else if (componentType === 'selectHardware') sh = item;
          else if (componentType === 'marineVinyls') mv = item;
        }
        onGridData?.(wb, sh, mv);
      }
    }
    if (!foundGrid) {
      onGridData?.(null, null, null);
    }
  }, [data, onGridData]);

  if (wcToken === undefined || isLoading) {
    return (
      <View
        style={[styles.loadingContainer, { backgroundColor: colors['app-bg'] }]}
      >
        <ActivityIndicator
          size="small"
          color={colors['app-button-primary-dark']}
        />
        <Text style={[styles.loadingText, { color: colors['app-primary'] }]}>
          Loading promos...
        </Text>
      </View>
    );
  }

  if (isError) {
    return (
      <View
        style={[styles.errorContainer, { backgroundColor: colors['app-bg'] }]}
      >
        <Text style={[styles.errorText, { color: colors['app-primary'] }]}>
          {error instanceof Error ? error.message : 'Failed to load promos'}
        </Text>
      </View>
    );
  }

  if (carouselData.length === 0) {
    return null;
  }

  return (
    <View style={styles.container}>
      <PromoCarousel carouselList={carouselData} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: margin.xs,
  },
  loadingContainer: {
    paddingVertical: padding.xl,
    alignItems: 'center',
    gap: margin.sm,
  },
  loadingText: {
    fontSize: 14,
  },
  errorContainer: {
    paddingVertical: padding.md,
    paddingHorizontal: padding.lg,
  },
  errorText: {
    fontSize: 14,
  },
});

export default PromoBanners;
