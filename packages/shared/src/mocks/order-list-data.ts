import type {
  OrderListOrder,
  OrderListOrderLine,
  OrderListHeaderCharge,
} from '../types/orders';

/**
 * Mock order list data for GRBFFGetOrderList
 * Used by the order summary modal
 */
const mockOrderListOrder: OrderListOrder = {
  OrderHeaderKey: '202601160947026553294735',
  OrderNo: 'Y105224425',
  DocumentType: '0001',
  EnterpriseCode: 'TV',
  OrderDate: '2026-01-16T09:47:02-05:00',
  Status: 'Shipped',
  OriginalTotalAmount: '39.00',
  OtherCharges: '-1.00',
  PriceInfo: {
    Currency: 'USD',
    EnterpriseCurrency: 'USD',
    TotalAmount: '36.82',
    ReportingConversionDate: '2026-01-16T09:47:02-05:00',
    ReportingConversionRate: '1.00',
  },
  OrderLines: {
    OrderLine: [
      {
        OrderHeaderKey: '202601160947026553294735',
        OrderLineKey: '202601160950176553294930',
        PrimeLineNo: '1',
        SubLineNo: '1',
        OrderedQty: '2.00',
        OriginalOrderedQty: '2.00',
        Status: 'Shipped',
        StatusQuantity: '2.00',
        Item: {
          ItemID: '230702',
          ItemDesc:
            'DOT Durable Cap 93-X2-10128-1A Short Barrel Nickel Plated Brass 100-pk',
          ItemShortDesc:
            'DOT Durable Cap 93-X2-10128-1A Short Barrel Nickel Plated Brass 100-pk (230702)',
          UnitOfMeasure: 'EA',
        },
        LinePriceInfo: {
          UnitPrice: '17.73',
          ListPrice: '17.73',
          LineTotal: '37.91',
          InvoicedLineTotal: '37.91',
          ActualPricingQty: '2.00',
          TaxableFlag: 'Y',
        },
        LineOverallTotals: {
          ExtendedPrice: '35.46',
          LineTotal: '37.91',
          Tax: '3.45',
          Discount: '1.00',
          PercentProfitMargin: '57.87',
        },
        LineCharges: {
          LineCharge: [
            {
              ChargeAmount: '1.00',
              ChargeCategory: 'DISCOUNT',
              ChargeName: 'SAMPLE_BOOKS',
              IsDiscount: 'Y',
              ChargeNameDetails: { Description: 'Discount - Sample Books' },
            },
          ],
        },
      },
    ] as OrderListOrderLine[],
  },
  OverallTotals: {
    GrandTotal: '36.82',
    GrandTax: '3.36',
    GrandDiscount: '1.00',
    LineSubTotal: '35.46',
    OverallChargeTotals: {
      OverallChargeTotal: [
        { ChargeCategory: 'Shipping', GrandCharges: '-1.00' },
        { ChargeCategory: 'DISCOUNT', GrandDiscount: '1.00' },
      ],
    },
  },
  HeaderCharges: {
    HeaderCharge: [
      {
        ChargeAmount: '-1.00',
        ChargeCategory: 'Shipping',
        ChargeName: 'Shipping',
        ChargeNameDetails: { Description: 'Shipping' },
      },
    ] as OrderListHeaderCharge[],
  },
};

/**
 * Get mock order list response (single order by OrderHeaderKey)
 */
export function getMockOrderListResponse(orderHeaderKey?: string) {
  const order =
    orderHeaderKey && orderHeaderKey !== mockOrderListOrder.OrderHeaderKey
      ? { ...mockOrderListOrder, OrderHeaderKey: orderHeaderKey }
      : mockOrderListOrder;

  return {
    Order: [order],
    FirstOrderHeaderKey: order.OrderHeaderKey,
    LastOrderHeaderKey: order.OrderHeaderKey,
    LastRecordSet: 'Y',
    TotalNumberOfRecords: '1',
    TotalOrderList: '1',
  };
}
