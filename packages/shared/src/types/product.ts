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


export type ShippingAddressPayload = Record<string, never>; // {}

export type ShippingAddressContactInfo = {
  country?: string;
  countryDisplayName?: string;

  firstName?: string;
  middleName?: string;
  lastName?: string;

  organizationName?: string;
  nickName?: string;

  addressId?: string;
  address1?: string;
  address2?: string;
  address3?: string;

  city?: string;
  state?: string;
  stateProvDisplayName?: string;

  zipCode?: string;

  phone1?: string;
  phone2?: string;
  mobilePhone1?: string;
  email1?: string;
  email2?: string;

  addressType?: string;
  primary?: string; // "1" or "0"
  status?: string;
  memberId?: string;

  // allow extra keys without breaking
  [key: string]: any;
};

export type ShippingAddressEntitledOrganization = {
  organizationId?: number;
  organizationName?: string;
  displayName?: string;
  distinguishedName?: string;
  memberId?: number;
  [key: string]: any;
};

export type ShippingAddressResponse = {
  // response variant 1
  entitledOrganizations?: ShippingAddressEntitledOrganization[];
  accountCheck?: boolean;

  // response variant 2 (organization bean style)
  contactInfo?: ShippingAddressContactInfo;
  addressBook?: ShippingAddressContactInfo[];

  displayName?: string;
  roles?: number[];
  description?: string;
  distinguishedName?: string;
  type?: string;
  organizationId?: string;
  state?: string;

  // allow extra keys without breaking
  [key: string]: any;
};
