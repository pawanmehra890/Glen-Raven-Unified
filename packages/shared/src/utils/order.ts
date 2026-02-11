import type { ChangeOrderPayload } from '../types/orders';

// ---------------------------------------------------------------------------
// Line-level charges / discounts (OrderLines, LineCharges, Notes)
// ---------------------------------------------------------------------------

/** Line charge item as collected in the add-charges modal form */
export interface LineChargeInput {
  chargeCategory: string;
  chargeName: string;
  chargeAmount: string;
  note?: string;
}

/** Contact info as collected in the add-charges modal */
export interface ContactInfoInput {
  contactType: string;
  contactDetails: string;
}

const DEFAULT_REASON_CODE = 'YCD_ADD_MODIFY_CHARGES';

/**
 * Build GRBFFChangeOrder payload from line-level modal form data
 */
export function buildChangeOrderPayload(params: {
  orderHeaderKey: string;
  orderLineKey: string;
  lineCharges: LineChargeInput[];
  contactInfo?: ContactInfoInput;
  displayLocalizedFieldInLocale?: string;
  ignoreOrdering?: string;
}): ChangeOrderPayload {
  const {
    orderHeaderKey,
    orderLineKey,
    lineCharges,
    contactInfo,
    displayLocalizedFieldInLocale = 'en_US_EST',
    ignoreOrdering = 'Y',
  } = params;

  const lineChargePayload = lineCharges.map(c => ({
    ChargeCategory: c.chargeCategory,
    ChargeName: c.chargeName,
    ChargePerLine: c.chargeAmount,
    ChargePerUnit: '0',
  }));

  const notes =
    contactInfo?.contactDetails || contactInfo?.contactType
      ? {
          Note: [
            {
              ContactReference: contactInfo.contactDetails || '',
              ContactType: contactInfo.contactType || '',
              NoteText:
                lineCharges
                  .map(c => c.note)
                  .filter(Boolean)
                  .join('; ') || '',
              Priority: '0',
              ReasonCode: DEFAULT_REASON_CODE,
              VisibleToAll: 'N',
            },
          ],
        }
      : undefined;

  return {
    Order: {
      DisplayLocalizedFieldInLocale: displayLocalizedFieldInLocale,
      IgnoreOrdering: ignoreOrdering,
      OrderHeaderKey: orderHeaderKey,
      OrderLines: {
        OrderLine: [
          {
            OrderLineKey: orderLineKey,
            ...(lineChargePayload.length > 0 && {
              LineCharges: { LineCharge: lineChargePayload },
            }),
            ...(notes && { Notes: notes }),
          },
        ],
      },
    },
  };
}

// ---------------------------------------------------------------------------
// Header-level charges / discounts (Order.HeaderCharges, Order.Notes)
// ---------------------------------------------------------------------------

/** Header charge item as collected in the add-charges modal form */
export interface HeaderChargeInput {
  chargeCategory: string;
  chargeName: string;
  chargeAmount: string;
  note?: string;
}

/**
 * Build GRBFFChangeOrder payload from header-level modal form data
 */
export function buildChangeOrderHeaderPayload(params: {
  orderHeaderKey: string;
  headerCharges: HeaderChargeInput[];
  contactInfo?: ContactInfoInput;
  displayLocalizedFieldInLocale?: string;
  ignoreOrdering?: string;
}): ChangeOrderPayload {
  const {
    orderHeaderKey,
    headerCharges,
    contactInfo,
    displayLocalizedFieldInLocale = 'en_US_EST',
    ignoreOrdering = 'Y',
  } = params;

  const headerChargePayload = headerCharges.map(c => ({
    ChargeAmount: c.chargeAmount,
    ChargeCategory: c.chargeCategory,
    ChargeName: c.chargeName,
  }));

  const notes =
    contactInfo?.contactDetails || contactInfo?.contactType
      ? {
          Note: [
            {
              ContactReference: contactInfo.contactDetails || '',
              ContactType: contactInfo.contactType || '',
              NoteText:
                headerCharges
                  .map(c => c.note)
                  .filter(Boolean)
                  .join('; ') || '',
              Priority: '0',
              ReasonCode: DEFAULT_REASON_CODE,
              VisibleToAll: 'N',
            },
          ],
        }
      : undefined;

  return {
    Order: {
      DisplayLocalizedFieldInLocale: displayLocalizedFieldInLocale,
      IgnoreOrdering: ignoreOrdering,
      OrderHeaderKey: orderHeaderKey,
      ...(headerChargePayload.length > 0 && {
        HeaderCharges: { HeaderCharge: headerChargePayload },
      }),
      ...(notes && { Notes: notes }),
    },
  };
}

// ---------------------------------------------------------------------------
// Special services (Order.SpecialServices)
// ---------------------------------------------------------------------------

/**
 * Build GRBFFChangeOrder payload for adding/updating special services on an order
 */
export function buildChangeOrderSpecialServicesPayload(params: {
  orderHeaderKey: string;
  specialServices: Array<{
    action: 'CREATE' | 'MODIFY' | 'DELETE';
    specialServicesCode: string;
  }>;
  ignoreOrdering?: string;
}): ChangeOrderPayload {
  const { orderHeaderKey, specialServices, ignoreOrdering = 'Y' } = params;

  return {
    Order: {
      IgnoreOrdering: ignoreOrdering,
      OrderHeaderKey: orderHeaderKey,
      SpecialServices: {
        SpecialService: specialServices.map(s => ({
          Action: s.action,
          SpecialServicesCode: s.specialServicesCode,
        })),
      },
    },
  };
}
