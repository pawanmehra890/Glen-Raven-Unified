import type { SpecialServicesItem } from '../types/orders';

/**
 * Mock special services data for GRBFFGetSpecialServicesList
 * Used by the special services modal
 */

export const mockSpecialServicesList: SpecialServicesItem[] = [
  {
    SpecialServicesCode: 'DECLVAL',
    SpecialServicesDescription: 'Declared Value Insurance',
    SpecialServicesKey: '201204041446263629',
  },
  {
    SpecialServicesCode: 'SHPNTFY',
    SpecialServicesDescription: 'Ship Notification',
    SpecialServicesKey: '201204041446263630',
  },
  {
    SpecialServicesCode: 'ADULTSIGN',
    SpecialServicesDescription: 'Adult Signature Required',
    SpecialServicesKey: '201204041446263631',
  },
  {
    SpecialServicesCode: 'DELCONF',
    SpecialServicesDescription: 'Delivery Confirmation',
    SpecialServicesKey: '201204041446263632',
  },
  {
    SpecialServicesCode: 'SATDELI',
    SpecialServicesDescription: 'Saturday Delivery',
    SpecialServicesKey: '201204041446263633',
  },
  {
    SpecialServicesCode: 'SIGNREQD',
    SpecialServicesDescription: 'Signature Required',
    SpecialServicesKey: '201204041446263634',
  },
  {
    SpecialServicesCode: 'TAGLESSCOD',
    SpecialServicesDescription: 'Tagless COD',
    SpecialServicesKey: '201204041446263635',
  },
  {
    SpecialServicesCode: 'SATPICKUP',
    SpecialServicesDescription: 'Saturday Pickup',
    SpecialServicesKey: '201204041446263636',
  },
  {
    SpecialServicesCode: 'RETSHIPLABEL',
    SpecialServicesDescription: 'Return Shipping Label Required',
    SpecialServicesKey: '201204041446263637',
  },
  {
    SpecialServicesCode: 'INDSIGN',
    SpecialServicesDescription: 'Indirect Signature Required',
    SpecialServicesKey: '201204041446263638',
  },
  {
    SpecialServicesCode: 'SHIPALERT',
    SpecialServicesDescription: 'Ship Alert Notification for Shipper',
    SpecialServicesKey: '201204041446263639',
  },
  {
    SpecialServicesCode: 'COD',
    SpecialServicesDescription: 'Collect On Delivery',
    SpecialServicesKey: '201204041446263640',
  },
  {
    SpecialServicesCode: '1ZOD',
    SpecialServicesDescription: '1ZCOD',
    SpecialServicesKey: '20130117095235113749827',
  },
];

/**
 * Get mock special services list response
 */
export function getMockSpecialServicesListResponse() {
  return {
    SpecialServicesList: {
      SpecialServices: mockSpecialServicesList,
    },
  };
}
