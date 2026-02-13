/**
 * Dashboard types for PromoBanner configuration.
 * Used for home screen carousels, grids, and promotional content.
 */

// ---------------------------------------------------------------------------
// Root
// ---------------------------------------------------------------------------

export interface PromoBanner {
  version: string;
  updatedAt: string;
  screen: string;
  sections: PromoBannerSection[];
}

export type PromoBannerSection = CarouselSection | GridSection;

// ---------------------------------------------------------------------------
// Carousel section
// ---------------------------------------------------------------------------

export interface CarouselSection {
  type: 'carousel';
  id: string;
  autoplay?: boolean;
  intervalMs?: number;
  pagination?: CarouselPagination;
  items: CarouselItem[];
}

export interface CarouselPagination {
  type: 'dots';
  activeStyle?: 'pill' | 'dot' | string;
}

export interface CarouselItem {
  id: string;
  title: string;
  subtitle?: string;
  badge?: PromoBadge;
  theme: PromoTheme;
  imageUrl: string;
  action: PromoAction;
}

// ---------------------------------------------------------------------------
// Grid section
// ---------------------------------------------------------------------------

export interface GridSection {
  type: 'grid';
  id: string;
  columns?: number;
  items: GridItem[];
}

export type GridItemLayout = 'wide' | 'half';

export interface GridItem {
  id: string;
  layout: GridItemLayout;
  title: string;
  subtitle?: string;
  cta?: PromoCta;
  imageUrl: string;
  theme: PromoTheme;
  badge?: PromoBadge;
  action: PromoAction;
}

// ---------------------------------------------------------------------------
// Shared: Badge, Theme, CTA, Action
// ---------------------------------------------------------------------------

export interface PromoBadge {
  text: string;
  style?: 'inverted' | 'outlineDanger' | string;
}

export interface PromoTheme {
  bgGradient?: [string, string];
  textColor?: string;
  icon?: string;
  overlay?: 'leftGradient' | string;
  ctaColor?: string;
}

export interface PromoCta {
  text: string;
  style?: 'primary' | 'filledAccent' | string;
}

export type PromoActionType = 'CATEGORY_LIST' | 'PDP' | string;

export interface PromoActionCategoryList {
  type: 'CATEGORY_LIST';
  categoryId: string;
  params?: {
    title?: string;
    sort?: string;
    filters?: Record<string, unknown>;
  };
}

export interface PromoActionPdp {
  type: 'PDP';
  productId: string;
  params?: {
    ref?: string;
    [key: string]: unknown;
  };
}

export type PromoAction = PromoActionCategoryList | PromoActionPdp;
