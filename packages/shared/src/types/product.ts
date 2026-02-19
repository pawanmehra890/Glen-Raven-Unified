// packages/shared/src/types/product.ts

export interface ProductRecommendationsRequest {}

export interface MarketingContentDescriptionItem {
  marketingText?: string;
  language?: string;
}

export interface MarketingSpotDataTitleItem {
  marketingSpotDataTitleId?: string;
  contentFormatName?: string;
  marketingSpotDataTitleActivityID?: string;

  MarketingContentDescription?: Array<Record<string, any>>;
  marketingContentDescription?: MarketingContentDescriptionItem[];

  contentClickAction?: string;

  marketingSpotDataTitleDataType?: string;
  contentId?: string;
  marketingSpotDataTitleName?: string;
  contentFormatId?: string;
  contentStoreId?: string;
  contentName?: string;
}

export interface ProductDescriptionItem {
  longDescription?: string;
  thumbnail?: string;
  language?: string;
  shortDescription?: string;
  fullImage?: string;
  productName?: string;
}

export interface ContractPriceItem {
  currency?: string;
  minimumQuantity?: string;
  maximumQuantity?: string;
  contractPrice?: string;

  minorVersionNumber?: string;
  majorVersionNumber?: string;
  origin?: string;
  name?: string;
  contractID?: string;
  ownerID?: string;
}

export interface AttributeItem {
  name?: string;
  stringValue?: string;
}

export interface PropertyItem {
  baseMarketingKey?: string;
  baseMarketingValue?: string;
}

export interface BaseMarketingSpotActivityDataItem {
  baseMarketingSpotActivityName?: string;
  productId?: string;

  description?: ProductDescriptionItem[];

  listPriceCurrency?: string;
  activityFormat?: string;
  standardPrice?: string;
  ownerID?: string;

  activityIdentifierName?: string;
  baseMarketingSpotActivityID?: string;
  baseMarketingSpotDataType?: string;

  productPartNumber?: string;
  activityIdentifierID?: string;

  standardPriceCurrency?: string;
  contractPrice?: ContractPriceItem[];

  attributes?: AttributeItem[];

  catalogEntryTypeCode?: string;
  activityPriority?: string;

  properties?: PropertyItem[];

  listPrice?: string;
}

export interface MarketingSpotDataItem {
  marketingSpotIdentifier?: string;
  marketingSpotDataTitle?: MarketingSpotDataTitleItem[];

  behavior?: string;
  nextTimeLimit?: string;

  eSpotName?: string;

  baseMarketingSpotActivityData?: BaseMarketingSpotActivityDataItem[];
}

export interface ProductRecommendationsResponse {
  MarketingSpotData?: MarketingSpotDataItem[];
  resourceId?: string;
  resourceName?: string;
}
