/**
 * Parses promo banner API response and returns grid items for wide banner and category cards.
 * Used by Home and Shop Product screens.
 */
import type {
  PromoBanner,
  PromoBannerSection,
  GridItem,
  GridSection,
} from '../types/dashboard';

const GRID_ITEM_IDS = {
  WIDE_BANNER: 'card_new_fabric',
  SELECT_HARDWARE: 'card_select_hardware',
  MARINE_VINYLS: 'card_marine_vinyls',
} as const;

export interface PromoGridData {
  wideBannerData: GridItem | null;
  selectHardwareData: GridItem | null;
  marineVinylsData: GridItem | null;
}

/**
 * Extract wide banner, select hardware, and marine vinyls grid items from promo API response.
 */
export function parsePromoGridFromResponse(
  data: PromoBanner | undefined
): PromoGridData {
  const result: PromoGridData = {
    wideBannerData: null,
    selectHardwareData: null,
    marineVinylsData: null,
  };
  if (!data?.sections?.length) return result;

  for (const section of data.sections as PromoBannerSection[]) {
    if (section.type !== 'grid') continue;
    const gridSection = section as GridSection;
    for (const item of gridSection.items) {
      switch (item.id) {
        case GRID_ITEM_IDS.WIDE_BANNER:
          result.wideBannerData = item;
          break;
        case GRID_ITEM_IDS.SELECT_HARDWARE:
          result.selectHardwareData = item;
          break;
        case GRID_ITEM_IDS.MARINE_VINYLS:
          result.marineVinylsData = item;
          break;
        default:
          break;
      }
    }
    break; // use first grid section only
  }
  return result;
}
