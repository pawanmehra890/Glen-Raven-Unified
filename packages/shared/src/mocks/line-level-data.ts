import type {
  CommonCodeItem,
  ChargeCategoryItem,
  ChargeNameItem,
} from '../types/orders';

/**
 * Mock line-level data for testing
 * Used by line-level charges/discounts modals (contact types, charge categories, charge names, item details)
 */

// Contact types (CommonCodeList CONTACT_TYPE)
export const mockContactTypes: CommonCodeItem[] = [
  { CodeShortDescription: 'Phone', CodeValue: 'PHONE' },
  { CodeShortDescription: 'E-Mail', CodeValue: 'EMAIL' },
  { CodeShortDescription: 'E-Commerce', CodeValue: 'ECOMMERCE' },
  { CodeShortDescription: 'Fax', CodeValue: 'FAX' },
];

// Charge categories (charges - IsDiscount N)
export const mockChargeCategories: ChargeCategoryItem[] = [
  { ChargeCategory: 'Shipping', Description: 'Shipping', IsDiscount: 'N' },
  { ChargeCategory: 'Handling', Description: 'Handling', IsDiscount: 'N' },
  {
    ChargeCategory: 'Personalization',
    Description: 'Personalization',
    IsDiscount: 'N',
  },
  {
    ChargeCategory: 'MISC_CHARGES',
    Description: 'Other Charges',
    IsDiscount: 'N',
  },
  {
    ChargeCategory: 'SHIPPING_CHARGE',
    Description: 'Shipping Charge',
    IsDiscount: 'N',
  },
  {
    ChargeCategory: 'Ship and Handling',
    Description: 'Shipping and Handling Charges',
    IsDiscount: 'N',
  },
];

// Discount categories (IsDiscount Y)
export const mockDiscountCategories: ChargeCategoryItem[] = [
  { ChargeCategory: 'Discount', Description: 'Discount', IsDiscount: 'Y' },
  {
    ChargeCategory: 'DISCOUNT',
    Description: 'DISCOUNT (Not to be used)',
    IsDiscount: 'Y',
  },
  {
    ChargeCategory: 'Return Shipping Fee',
    Description: 'Return Shipping Fee',
    IsDiscount: 'Y',
  },
  {
    ChargeCategory: 'RESTOCKING_FEE',
    Description: 'Restocking Fee',
    IsDiscount: 'Y',
  },
  { ChargeCategory: 'WC', Description: 'Websphere Pricing', IsDiscount: 'Y' },
  {
    ChargeCategory: 'WC_SHIP_PROMOTION',
    Description: 'WC Shipping Promotion',
    IsDiscount: 'Y',
  },
];

// Charge names (e.g. for DISCOUNT category)
export const mockChargeNames: ChargeNameItem[] = [
  {
    ChargeCategory: 'DISCOUNT',
    ChargeName: 'SAMPLE_BOOKS',
    Description: 'Discount - Sample Books',
  },
  {
    ChargeCategory: 'DISCOUNT',
    ChargeName: 'PROD_SAMPLES_SC',
    Description: 'Product Samples - Sun Control',
  },
  {
    ChargeCategory: 'DISCOUNT',
    ChargeName: 'PRICE_MATCH',
    Description: 'Price Match',
  },
  {
    ChargeCategory: 'DISCOUNT',
    ChargeName: 'MANUAL_DISCOUNT',
    Description: 'Manual Discount',
  },
  {
    ChargeCategory: 'DISCOUNT',
    ChargeName: 'DISC_FABRIC',
    Description: 'Discount - Fabric',
  },
  {
    ChargeCategory: 'DISCOUNT',
    ChargeName: 'DISC_FLASH',
    Description: 'Discount - Flash Sale',
  },
  { ChargeCategory: 'DISCOUNT', ChargeName: 'REBATE', Description: 'Rebate' },
  {
    ChargeCategory: 'DISCOUNT',
    ChargeName: 'DONATION',
    Description: 'Donation',
  },
];

// Charge names for non-discount (e.g. Shipping, Handling)
export const mockChargeNamesForCharges: ChargeNameItem[] = [
  {
    ChargeCategory: 'Shipping',
    ChargeName: 'STANDARD',
    Description: 'Standard Shipping',
  },
  {
    ChargeCategory: 'Shipping',
    ChargeName: 'EXPRESS',
    Description: 'Express Shipping',
  },
  {
    ChargeCategory: 'Handling',
    ChargeName: 'STANDARD_HANDLING',
    Description: 'Standard Handling',
  },
  {
    ChargeCategory: 'MISC_CHARGES',
    ChargeName: 'OTHER',
    Description: 'Other Charges',
  },
];

// Mock order keys for ChangeOrder when not provided by parent (e.g. demo)
export const mockOrderHeaderKey = '202601271233086557266055';
export const mockOrderLineKey = '202601281255066557451896';

// Line-level item details (product shown in add charges/discounts modal)
export const mockLineLevelItemDetails = {
  image: 'https://placehold.co/80x44',
  name: 'Sunbrella® Transcend Upholstery 54" Overdraw Neon 87002-0006',
  sku: '743969',
};

// Additional sample line items for different contexts
export const mockLineLevelItemDetailsList = [
  mockLineLevelItemDetails,
  {
    image: 'https://placehold.co/80x44',
    name: 'Awning Molding #555 Aluminium 90 degree 7\'-6"',
    sku: '295782',
  },
  {
    image: 'https://placehold.co/80x44',
    name: 'Canvas Fabric Premium Grade',
    sku: '295784',
  },
  {
    image: 'https://placehold.co/80x44',
    name: 'Upholstery Material Standard',
    sku: '295785',
  },
];

/**
 * Get mock common code list response (contact types)
 */
export function getMockCommonCodeListResponse() {
  return {
    CommonCodeList: {
      CommonCode: mockContactTypes,
    },
  };
}

/**
 * Get mock charge category list response (charges or discounts)
 */
export function getMockChargeCategoryListResponse(isDiscount: 'Y' | 'N') {
  const list =
    isDiscount === 'Y' ? mockDiscountCategories : mockChargeCategories;
  return {
    ChargeCategoryList: {
      ChargeCategory: list,
    },
  };
}

/**
 * Get mock charge name list response (optionally filtered by charge category)
 */
export function getMockChargeNameListResponse(chargeCategory?: string): {
  ChargeNameList: { ChargeName: ChargeNameItem[] };
} {
  let list = [...mockChargeNames, ...mockChargeNamesForCharges];
  if (chargeCategory) {
    list = list.filter(item => item.ChargeCategory === chargeCategory);
  }
  return {
    ChargeNameList: {
      ChargeName: list.length > 0 ? list : mockChargeNames,
    },
  };
}

/**
 * Get mock item details for a line (e.g. by index or sku)
 */
export function getMockLineLevelItemDetails(index = 0) {
  return mockLineLevelItemDetailsList[index] ?? mockLineLevelItemDetails;
}
