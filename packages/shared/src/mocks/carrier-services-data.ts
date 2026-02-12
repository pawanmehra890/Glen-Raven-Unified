import type { CarrierServiceItem } from '../types/orders';

/**
 * Mock carrier services data for GRBFFGetCarrierServiceList
 * Used by the select carrier modal
 */
export const mockCarrierServicesList: CarrierServiceItem[] = [
  {
    CarrierServiceKey: '202412131132296303709528',
    CarrierServiceCode: 'LTL Ground',
    MaximumTransitDays: '0',
    MinimumTransitDays: '0',
    SCAC: 'PCSR',
    CarrierServiceDesc: 'LTL Ground',
    SCACAndService: 'PCSR - LTL Ground',
    UsedForOrdering: 'N',
    OrganizationCode: 'DEFAULT',
    SCACAndServiceDesc: 'PCSR - LTL Ground',
    SCACDesc: 'Pronto Delivery Service',
  },
  {
    CarrierServiceKey: '20140203081634477715852',
    CarrierServiceCode: 'RL',
    MaximumTransitDays: '0',
    MinimumTransitDays: '0',
    SCAC: 'ROUT',
    CarrierServiceDesc: 'See Routing Letter',
    SCACAndService: 'ROUT - RL',
    UsedForOrdering: 'N',
    OrganizationCode: 'DEFAULT',
    SCACAndServiceDesc: 'See Routing Letter',
    SCACDesc: 'See Routing Letter',
  },
  {
    CarrierServiceKey: '202303302329525828029552',
    CarrierServiceCode: 'Home Delivery',
    MaximumTransitDays: '0',
    MinimumTransitDays: '0',
    SCAC: 'FEDX - SUN',
    CarrierServiceDesc: 'Home Delivery',
    SCACAndService: 'FEDX - SUN - Home Delivery',
    UsedForOrdering: 'N',
    OrganizationCode: 'DEFAULT',
    SCACAndServiceDesc: 'Sunbrella FedEx Home Delivery',
    SCACDesc: 'FedEx - Sunbrella',
  },
  {
    CarrierServiceKey: '201602121403231194626014',
    CarrierServiceCode: 'LTL Ground',
    MaximumTransitDays: '0',
    MinimumTransitDays: '0',
    SCAC: 'AKMR',
    CarrierServiceDesc: 'LTL Ground',
    SCACAndService: 'AKMR - LTL Ground',
    UsedForOrdering: 'N',
    OrganizationCode: 'DEFAULT',
    SCACAndServiceDesc: 'AKMR - LTL Ground',
    SCACDesc: 'Alaska Marines Lines',
  },
  {
    CarrierServiceKey: '201806131124192090871764',
    CarrierServiceCode: 'LTL Ground',
    MaximumTransitDays: '0',
    MinimumTransitDays: '0',
    SCAC: 'CONS',
    CarrierServiceDesc: 'LTL Ground',
    SCACAndService: 'CONS - LTL Ground',
    UsedForOrdering: 'N',
    OrganizationCode: 'DEFAULT',
    SCACAndServiceDesc: 'CONS - LTL Ground',
    SCACDesc: 'Consignment',
  },
  {
    CarrierServiceKey: '20130215093232132921756',
    CarrierServiceCode: 'Container',
    MaximumTransitDays: '0',
    MinimumTransitDays: '0',
    SCAC: 'Ocean',
    CarrierServiceDesc: 'Container',
    SCACAndService: 'Ocean - Container',
    UsedForOrdering: 'N',
    OrganizationCode: 'Ocean',
    SCACAndServiceDesc: 'Ocean - Container',
    SCACDesc: 'Miscellaneous Carrier',
  },
];

/**
 * Get mock carrier service list response
 */
export function getMockCarrierServiceListResponse() {
  return {
    CarrierService: mockCarrierServicesList,
  };
}
