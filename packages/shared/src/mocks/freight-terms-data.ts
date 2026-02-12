import type { FreightTermsItem } from '../types/orders';

/**
 * Mock freight terms data for GRBFFGetFreightTermsList
 * Used by the select carrier modal
 */
export const mockFreightTermsList: FreightTermsItem[] = [
  {
    FreightTermsKey: '201806072155252083948071',
    FreightTerms: '3rdParty',
    Description: '3rd Party',
    ShortDescription: '3rd Party',
    ChargesPaidBy: 'BUYER',
  },
  {
    FreightTermsKey: '200404280929124503',
    FreightTerms: 'COLLECT',
    Description: 'Collect',
    ShortDescription: 'Collect',
    ChargesPaidBy: 'BUYER',
  },
  {
    FreightTermsKey: '200404280928064502',
    FreightTerms: 'PREPAID',
    Description: 'Prepaid',
    ShortDescription: 'Prepaid',
    ChargesPaidBy: 'SHIPPER',
  },
];

/**
 * Get mock freight terms list response
 */
export function getMockFreightTermsListResponse() {
  return {
    FreightTerms: mockFreightTermsList,
  };
}
