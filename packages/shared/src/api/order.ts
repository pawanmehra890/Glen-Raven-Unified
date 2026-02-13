import { API_ENDPOINTS } from '../constants';
import * as OrderTypes from '../types/orders';
import type { OrderLevel } from '../types/orders';
import {
  getMockCommonCodeListResponse,
  getMockChargeCategoryListResponse,
  getMockChargeNameListResponse,
} from '../mocks/line-level-data';
import { getMockSpecialServicesListResponse } from '../mocks/special-services-data';
import { getMockCarrierServiceListResponse } from '../mocks/carrier-services-data';
import { getMockFreightTermsListResponse } from '../mocks/freight-terms-data';
import { getMockOrderListResponse } from '../mocks/order-list-data';

import { apiClient } from './index';

/** Use mock data for line-level dropdowns (common code, charge category, charge name) until API is ready */
const USE_LINE_LEVEL_MOCK = true;

/**
 * Creates a draft order
 * @param payload - The order payload
 * @returns The created draft order response
 */
export const createDraftOrder = async (
  payload: OrderTypes.CreateDraftOrderPayload
): Promise<OrderTypes.CreateDraftOrderResponse> => {
  // TODO: Uncomment when API is working
  // const { data } = await apiClient.post<OrderTypes.DraftOrderResponse>(
  //   API_ENDPOINTS.ORDERS.CREATE_DRAFT_ORDER,
  //   payload
  // );
  // return data;

  // Ignore payload for static response
  void payload;

  // Simulate API delay for testing (2 seconds)
  await new Promise(resolve => setTimeout(resolve, 2000));

  // Static response for testing
  return {
    Order: {
      CustomerPONo: '1234567890',
      DocumentType: '0001',
      DraftOrderFlag: 'Y',
      EnterpriseCode: 'TV',
      EntryType: 'Call Center',
      MaxOrderStatusDesc: 'Draft Order Created',
      OrderDate: new Date().toISOString(),
      OrderHeaderKey: '202601271233086557266055',
      OrderName: 'Test Order',
      // Mocked OrderNo format similar to real system (e.g. Y105224646)
      OrderNo: `Y${Date.now().toString().slice(-9)}`,
      SellerOrganizationCode: 'TV',
      TaxExemptFlag: 'N',
      TaxExemptionCertificate: 'Text Tax Exemption Certificate',
      isHistory: 'N',
      PriceInfo: {
        Currency: 'USD',
        TotalAmount: '0.00',
      },
    },
  };
};

/**
 * Gets complete customer list
 * @param payload - The customer list request payload
 * @returns The customer list response
 */
export const getCompleteCustomerList = async (
  payload: OrderTypes.GetCompleteCustomerListPayload
): Promise<OrderTypes.GetCompleteCustomerListResponse> => {
  // TODO: Uncomment when API is working
  // const { data } = await apiClient.post<OrderTypes.CustomerListResponse>(
  //   API_ENDPOINTS.ORDERS.GET_COMPLETE_CUSTOMER_LIST,
  //   payload
  // );
  // return data;

  // Ignore payload for static response
  void payload;

  // Simulate API delay for testing (2 seconds)
  await new Promise(resolve => setTimeout(resolve, 2000));

  // MOCK DATA - As per documentation structure with proper addresses
  return {
    CustomerList: {
      Customer: [
        {
          CustomerKey: '2013022009310677322001',
          CustomerID: '491301',
          OrganizationCode: 'T100000000_TV',
          OrganizationName: 'DAVID STOLTZFOOS',
          BuyerOrganizationCode: 'T100000000_TV',
          CustomerLevel: 'TV0000',
          Status: '10',
          // Customer Level Default Addresses
          DefaultBillToAddress: {
            CustomerAdditionalAddressID: '491301',
            PersonInfoKey: '20130322170423141974717',
            AddressLine1: '2611 HILLTOP RD',
            AddressLine2: '',
            City: 'OAKDALE',
            State: 'PA',
            ZipCode: '15071-2101',
            Company: 'DAVID HALL',
            Country: 'US',
            CountryDesc: 'US',
            DayPhone: '',
            EMailID: '',
            FirstName: '',
            LastName: '',
            IsCommercialAddress: 'N',
            IsBillTo: 'Y',
            IsDefaultBillTo: 'Y',
            isHistory: 'N',
          },
          DefaultShipToAddress: {
            CustomerAdditionalAddressID: '4913010001',
            PersonInfoKey: '202512170108096544181815',
            AddressLine1: '21292 FLIPPIN RD',
            AddressLine2: '',
            City: 'WARSAW',
            State: 'MO',
            ZipCode: '65355-5470',
            Company: '',
            Country: 'US',
            CountryDesc: 'US',
            DayPhone: '8797786767',
            EMailID: '',
            FirstName: 'Geetha132',
            LastName: '',
            IsCommercialAddress: 'Y',
            IsAddressVerified: 'N',
            IsShipTo: 'Y',
            IsDefaultShipTo: 'Y',
            isHistory: 'N',
          },
          DefaultSoldToAddress: {
            CustomerAdditionalAddressID: '491301',
            PersonInfoKey: '202510100754206525071584',
            AddressLine1: '2829 E MCDOWELL RD',
            AddressLine2: '',
            City: 'PHOENIX',
            State: 'AZ',
            ZipCode: '85008-3640',
            Company: '',
            Country: 'US',
            CountryDesc: 'US',
            DayPhone: '3333333333',
            EMailID: 'geetha@acuverconsulting.com',
            FirstName: 'A',
            LastName: 'B',
            IsCommercialAddress: 'Y',
            IsAddressVerified: 'N',
            IsSoldTo: 'Y',
            IsDefaultSoldTo: 'Y',
            isHistory: 'N',
          },
          // Customer Contact List
          CustomerContactList: {
            CustomerContact: [
              {
                CustomerContactID: '100231059',
                FirstName: 'Ankit',
                LastName: 'mehra',
                EmailID: 'ankit.mm.test@gmail.com',
                DayPhone: '270-439-9475',
                Status: '10',
              },
              {
                CustomerContactID: '100231060',
                FirstName: 'David',
                LastName: 'Stoltzfoos',
                EmailID: 'david@stoltzfoos.com',
                DayPhone: '270-439-9476',
                Status: '10',
              },
            ],
          },
        },
        {
          CustomerKey: '2013022009310677322002',
          CustomerID: '2400401',
          OrganizationCode: 'TV',
          OrganizationName: 'DAVID HALL',
          BuyerOrganizationCode: '2400401',
          CustomerLevel: 'TV0000',
          Status: '10',
          DefaultBillToAddress: {
            PersonInfoKey: '20130224190451110476055',
            AddressLine1: '2611 HILLTOP RD',
            City: 'OAKDALE',
            State: 'PA',
            ZipCode: '15071-2101',
            Company: 'DAVID HALL',
            Country: 'US',
            IsCommercialAddress: 'N',
            IsBillTo: 'Y',
            IsDefaultBillTo: 'Y',
          },
          DefaultShipToAddress: {
            PersonInfoKey: '20130224190451110476056',
            AddressLine1: '2715 B CARNEAL LANE',
            City: 'OAK GROVE',
            State: 'KY',
            ZipCode: '42262',
            Country: 'US',
            IsShipTo: 'Y',
            IsDefaultShipTo: 'Y',
          },
          CustomerContactList: {
            CustomerContact: [
              {
                CustomerContactID: '1',
                FirstName: '',
                LastName: 'DAVID HALL',
                EmailID: '',
                DayPhone: '270-439-9475',
                Status: '10',
              },
            ],
          },
        },
      ],
      TotalNumberOfRecords: '3',
    },
  };
};

/**
 * Modifies fulfillment options
 * @param payload - The fulfillment options payload
 * @returns The modified fulfillment options response
 */
export const modifyFulfillmentOptions = async (
  payload: OrderTypes.ModifyFulfillmentOptionsPayload
): Promise<OrderTypes.ModifyFulfillmentOptionsResponse> => {
  // TODO: Uncomment when API is working
  // const { data } =
  //   await apiClient.post<OrderTypes.ModifyFulfillmentOptionsResponse>(
  //     API_ENDPOINTS.ORDERS.MODIFY_FULFILLMENT_OPTIONS,
  //     payload
  //   );
  // return data;

  // Simulate API delay for testing (1 second)
  await new Promise(resolve => setTimeout(resolve, 1000));

  console.log('🔄 GRBFFModifyFulfillmentOptions called with payload:', payload);

  // MOCK DATA - Simple response with OrderHeaderKey
  // Step 3: Attach Customer to Draft Order
  return {
    OrderHeaderKey: payload.OrderHeaderKey || '202602110855176964768854',
  };
};

/**
 * Gets complete item list
 * @param payload - The item list request payload
 * @returns The item list response
 */
export const getCompleteItemList = async (
  payload: OrderTypes.GetCompleteItemListPayload
): Promise<OrderTypes.GetCompleteItemListResponse> => {
  // TODO: Replace with actual API call when backend is ready
  // const { data } = await apiClient.post<OrderTypes.GetCompleteItemListResponse>(
  //   API_ENDPOINTS.ORDERS.GET_COMPLETE_ITEM_LIST,
  //   payload
  // );
  // return data;

  // Ignore payload for mock data
  void payload;

  // MOCK DATA - Return dummy product data for development
  return new Promise(resolve => {
    setTimeout(() => {
      const mockData: OrderTypes.GetCompleteItemListResponse = {
        totalCount: 15,
        items: [
          {
            id: 'item-1',
            itemId: 'SKU877355',
            sku: 'SKU877355',
            name: 'Sunbrella® Fusion Upholstery',
            description:
              'Sunbrella® Fusion Upholstery fabric offers lasting comfort and style for indoor and outdoor spaces.',
            color: 'Black',
            size: 'Standard pack of 43.745 yd',
            packSize: '43.745 yd',
            unitLabel: 'Yard',
            uom: 'YD',
            currentPrice: 110.56,
            originalPrice: 229.99,
            listPrice: 229.99,
            salePrice: 110.56,
            imageUrl:
              'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=800&h=600&fit=crop',
            images: [
              'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=800&h=600&fit=crop',
            ],
            inStock: true,
            availableQuantity: 150,
            priceTiers: [
              { range: '1 - 4', price: '$110.56 /Yard' },
              { range: '5 - 9', price: '$105.03 /Yard' },
              { range: '10+', price: '$99.50 /Yard' },
            ],
            sidemarks: [],
          },
          {
            id: 'item-2',
            itemId: 'SKU877356',
            sku: 'SKU877356',
            name: 'Premium Canvas Fabric',
            description:
              'Heavy-duty canvas fabric perfect for awnings and outdoor furniture.',
            color: 'Navy',
            size: 'Standard pack of 50.0 yd',
            packSize: '50.0 yd',
            unitLabel: 'Yard',
            uom: 'YD',
            currentPrice: 85.99,
            originalPrice: 120.0,
            listPrice: 120.0,
            salePrice: 85.99,
            imageUrl:
              'https://images.unsplash.com/photo-1586953208270-e8ff7154a621?w=800&h=600&fit=crop',
            images: [
              'https://images.unsplash.com/photo-1586953208270-e8ff7154a621?w=800&h=600&fit=crop',
            ],
            inStock: true,
            availableQuantity: 200,
            priceTiers: [
              { range: '1 - 4', price: '$85.99 /Yard' },
              { range: '5 - 9', price: '$81.69 /Yard' },
              { range: '10+', price: '$77.39 /Yard' },
            ],
            sidemarks: [],
          },
          {
            id: 'item-3',
            itemId: 'SKU877357',
            sku: 'SKU877357',
            name: 'Outdoor Performance Material',
            description:
              'Weather-resistant performance fabric with UV protection.',
            color: 'Gray',
            size: 'Standard pack of 45.5 yd',
            packSize: '45.5 yd',
            unitLabel: 'Yard',
            uom: 'YD',
            currentPrice: 95.5,
            originalPrice: 140.0,
            listPrice: 140.0,
            salePrice: 95.5,
            imageUrl:
              'https://images.unsplash.com/photo-1586953208555-6f8e50c8e6be?w=800&h=600&fit=crop',
            images: [
              'https://images.unsplash.com/photo-1586953208555-6f8e50c8e6be?w=800&h=600&fit=crop',
            ],
            inStock: true,
            availableQuantity: 120,
            priceTiers: [
              { range: '1 - 4', price: '$95.50 /Yard' },
              { range: '5 - 9', price: '$90.72 /Yard' },
              { range: '10+', price: '$85.95 /Yard' },
            ],
            sidemarks: [],
          },
          {
            id: 'item-4',
            itemId: 'SKU877358',
            sku: 'SKU877358',
            name: 'Textilene® Screen Fabric',
            description:
              'High-quality screen fabric for superior sun protection.',
            color: 'Beige',
            size: 'Standard pack of 40.0 yd',
            packSize: '40.0 yd',
            unitLabel: 'Yard',
            uom: 'YD',
            currentPrice: 125.0,
            originalPrice: 165.0,
            listPrice: 165.0,
            salePrice: 125.0,
            imageUrl:
              'https://images.unsplash.com/photo-1586953208398-d044c193ce8d?w=800&h=600&fit=crop',
            images: [
              'https://images.unsplash.com/photo-1586953208398-d044c193ce8d?w=800&h=600&fit=crop',
            ],
            inStock: true,
            availableQuantity: 80,
            priceTiers: [
              { range: '1 - 4', price: '$125.00 /Yard' },
              { range: '5 - 9', price: '$118.75 /Yard' },
              { range: '10+', price: '$112.50 /Yard' },
            ],
            sidemarks: [],
          },
          {
            id: 'item-5',
            itemId: 'SKU877359',
            sku: 'SKU877359',
            name: 'Acrylic Awning Fabric',
            description:
              'Solution-dyed acrylic fabric for awnings and canopies.',
            color: 'Green',
            size: 'Standard pack of 48.0 yd',
            packSize: '48.0 yd',
            unitLabel: 'Yard',
            uom: 'YD',
            currentPrice: 78.99,
            originalPrice: 110.0,
            listPrice: 110.0,
            salePrice: 78.99,
            imageUrl:
              'https://images.unsplash.com/photo-1586953208497-fc2f315fe867?w=800&h=600&fit=crop',
            images: [
              'https://images.unsplash.com/photo-1586953208497-fc2f315fe867?w=800&h=600&fit=crop',
            ],
            inStock: true,
            availableQuantity: 180,
            priceTiers: [
              { range: '1 - 4', price: '$78.99 /Yard' },
              { range: '5 - 9', price: '$75.04 /Yard' },
              { range: '10+', price: '$71.09 /Yard' },
            ],
            sidemarks: [],
          },
          {
            id: 'item-6',
            itemId: 'SKU877360',
            sku: 'SKU877360',
            name: 'Marine Grade Vinyl',
            description:
              'Durable marine-grade vinyl for boats and outdoor applications.',
            color: 'White',
            size: 'Standard pack of 35.0 yd',
            packSize: '35.0 yd',
            unitLabel: 'Yard',
            uom: 'YD',
            currentPrice: 145.0,
            originalPrice: 195.0,
            listPrice: 195.0,
            salePrice: 145.0,
            imageUrl:
              'https://images.unsplash.com/photo-1586953208439-b0cdd4fae1c3?w=800&h=600&fit=crop',
            images: [
              'https://images.unsplash.com/photo-1586953208439-b0cdd4fae1c3?w=800&h=600&fit=crop',
            ],
            inStock: true,
            availableQuantity: 95,
            priceTiers: [
              { range: '1 - 4', price: '$145.00 /Yard' },
              { range: '5 - 9', price: '$137.75 /Yard' },
              { range: '10+', price: '$130.50 /Yard' },
            ],
            sidemarks: [],
          },
        ],
      };
      resolve(mockData);
    }, 800); // Simulate API delay
  });
};

/**
 * Gets fulfillment options wrapper service
 * @param payload - The fulfillment options request payload
 * @returns The fulfillment options response
 */
export const getFulfillmentOptionsWrapperService = async (
  payload: OrderTypes.GetFulfillmentOptionsWrapperServicePayload
): Promise<OrderTypes.GetFulfillmentOptionsWrapperServiceResponse> => {
  // TODO: Replace with actual API call when backend is ready
  // const { data } =
  //   await apiClient.post<OrderTypes.GetFulfillmentOptionsWrapperServiceResponse>(
  //     API_ENDPOINTS.ORDERS.GET_FULFILLMENT_OPTIONS_WRAPPER_SERVICE,
  //     payload
  //   );
  // return data;

  console.log('🔄 STEP 4.2: GetFulfillmentOptionsWrapperService called');
  console.log('📤 Payload:', payload);

  // MOCK DATA - Return dummy fulfillment options for development
  return new Promise(resolve => {
    setTimeout(() => {
      // Get data from payload for dynamic response
      const promiseLine = payload.PromiseLines.PromiseLine[0];
      const requiredQty = promiseLine?.RequiredQty || '2';

      // Log for debugging
      console.log('📋 ItemID:', promiseLine?.ItemID);
      console.log('📊 RequiredQty:', requiredQty);
      console.log('📏 UOM:', promiseLine?.UnitOfMeasure);

      const mockResponse: OrderTypes.GetFulfillmentOptionsWrapperServiceResponse =
        {
          EvaluateOptions: {
            EvaluateOption: [
              {
                ShipToAddress: {
                  PersonInfoKey: '202512170108096544181815',
                  ZipCode: '65355',
                  Country: 'US',
                },
                OptionNo: '1',
                DeliveryMethod: 'DEL',
                Node: '',
              },
              {
                ShipToAddress: {
                  PersonInfoKey: '202512170108096544181815',
                  ZipCode: '65355',
                  Country: 'US',
                },
                OptionNo: '2',
                DeliveryMethod: 'SHP',
                Node: '',
              },
              {
                OptionNo: '3',
                DeliveryMethod: 'PICK',
                Node: '',
              },
            ],
          },
          OrganizationCode: 'TV',
          PromiseLines: {
            PromiseLine: [
              {
                Options: {
                  Option: [
                    {
                      OptionNo: '3',
                      ProductAvailableDate: '2026-02-11T00:00:00-05:00',
                      Assignments: {
                        Assignment: [
                          {
                            Procurements: {},
                            Quantity: requiredQty,
                            Supplies: {
                              Supply: {
                                TagNumber: '00000000001151233743',
                                LastShipDate: '2028-02-11',
                                CapacityReservationEndTimeStamp:
                                  '2026-02-11T23:59:59-05:00',
                                OrderLineReservationKey: '',
                                Quantity: '2.60',
                                RequestedReservationDate: '',
                                AvailableQuantity: '2.60',
                                ItemID: '',
                                OrderLineReference: '',
                                CapacityReservationDate: '2026-02-11',
                                ConsumedQuantity: '2.00',
                                UOM: '',
                                ConsolidationGroupKey: '',
                                FirstShipDate: '2026-02-11',
                                ReservationID: '',
                                AcrossAllTag: 'N',
                                DemandType: '',
                                OrganizationCode: '',
                                Tag: {
                                  RevisionNo: 'Y',
                                  TagNumber: '00000000001149754922',
                                  BatchNo: '00000000001149754922',
                                  LotAttribute1: 'Y',
                                  LotNumber: '',
                                },
                                ShipNode: 'TE',
                                ProductClass: '',
                                Track: 'Y',
                              },
                            },
                            ShipDate: '2026-02-11T01:47:39-05:00',
                            ProductAvailDate: '2026-02-11',
                            SubstituteItems: {},
                          },
                        ],
                      },
                      DeliveryDate: '2026-02-11T01:47:39-05:00',
                      HasAnyUnavailableQty: 'N',
                      IsUnavailable: 'N',
                    },
                    {
                      OptionNo: '2',
                      ProductAvailableDate: '2026-02-11T00:00:00-05:00',
                      Assignments: {
                        Assignment: [
                          {
                            Procurements: {},
                            Quantity: '2.00',
                            Supplies: {
                              Supply: {
                                TagNumber: '00000000001149754922',
                                LastShipDate: '2028-02-11',
                                CapacityReservationEndTimeStamp:
                                  '2026-02-11T23:59:59-05:00',
                                OrderLineReservationKey: '',
                                Quantity: '2.60',
                                RequestedReservationDate: '',
                                AvailableQuantity: '2.60',
                                ItemID: '',
                                OrderLineReference: '',
                                CapacityReservationDate: '2026-02-11',
                                ConsumedQuantity: '2.00',
                                UOM: '',
                                ConsolidationGroupKey: '',
                                FirstShipDate: '2026-02-11',
                                ReservationID: '',
                                AcrossAllTag: 'N',
                                DemandType: '',
                                OrganizationCode: '',
                                Tag: {
                                  RevisionNo: 'Y',
                                  TagNumber: '00000000001149754922',
                                  BatchNo: '00000000001149754922',
                                  LotAttribute1: 'Y',
                                  LotNumber: '',
                                },
                                ShipNode: 'TE',
                                ProductClass: '',
                                Track: 'Y',
                              },
                            },
                            ShipDate: '2026-02-11T01:47:39-05:00',
                            ProductAvailDate: '2026-02-11',
                            SubstituteItems: {},
                          },
                        ],
                      },
                      DeliveryDate: '2026-02-11T01:47:39-05:00',
                      HasAnyUnavailableQty: 'N',
                      IsUnavailable: 'N',
                    },
                  ],
                },
                LineId: '1',
                ReqEndDate: '',
                UnitOfMeasure: 'YD',
                OrderLine: {
                  OrderLineKey: '',
                },
                RequiredQty: '2',
                BundleFulfillmentMode: '01',
                IsBundleParent: 'N',
                ProductClass: 'A',
                ItemID: '721755',
                ReqStartDate: '',
              },
            ],
          },
          SourcingClassification: 'TE',
        };
      resolve(mockResponse);
    }, 500); // Simulate API delay
  });
};

/**
 * Reserves available inventory
 * @param payload - The reserve inventory payload
 * @returns The reserve inventory response
 */
export const reserveAvailableInventoryEx = async (
  payload: OrderTypes.ReserveAvailableInventoryExPayload
): Promise<OrderTypes.ReserveAvailableInventoryExResponse> => {
  // TODO: Replace with actual API call when backend is ready
  // const { data } =
  //   await apiClient.post<OrderTypes.ReserveAvailableInventoryExResponse>(
  //     API_ENDPOINTS.ORDERS.RESERVE_AVAILABLE_INVENTORY_EX,
  //     payload
  //   );
  // return data;

  // MOCK DATA - Return dummy reservation response based on payload
  console.log('ReserveAvailableInventoryEx called with payload:', payload);

  return new Promise(resolve => {
    setTimeout(() => {
      const mockResponse: OrderTypes.ReserveAvailableInventoryExResponse = {
        AggregateSupplyOfNonRequestedTag:
          payload.AggregateSupplyOfNonRequestedTag,
        IgnoreOrdering: payload.IgnoreOrdering,
        OptimizationType: '01',
        CheckInventory: payload.CheckInventory,
        DisplayLocalizedFieldInLocale: payload.DisplayLocalizedFieldInLocale,
        IsIntendToUpdate: payload.IsIntendToUpdate,
        OrganizationCode: payload.OrganizationCode,
        PromiseLines: {
          PromiseLine: payload.PromiseLines.PromiseLine.map(line => ({
            ReqEndDate: line.ReqEndDate,
            TagNumber: line.Tag.TagNumber,
            BundleFulfillmentMode: '01',
            Segment: '',
            NewItemID: '',
            SCAC: '',
            Reservations: {
              QtyToBeReserved: line.RequiredQty,
              TotalReservedQty: line.RequiredQty, // Mock: Successfully reserved all
              AvailableQty: line.RequiredQty, // Mock: Available quantity
            },
            KitQty: '1.00',
            AutoReplacedByPreferredSubstitute: 'N',
            DistributionRuleId: '',
            ProductClass: line.ProductClass,
            ReqStartDate: line.ReqStartDate,
            FulfillmentType: '',
            CarrierServiceCode: '',
            DeliveryMethod: 'SHP',
            LineId: line.LineId,
            UnitOfMeasure: line.UnitOfMeasure,
            ReceivingNode: '',
            IsBundleParent: 'N',
            ItemID: line.ItemID,
            LevelOfService: '',
            SegmentType: '',
            IsSubOnOrderAllowed: 'N',
            BundleParentLineId: '',
            ItemGroupCode: 'PROD',
            RequiredQty: line.RequiredQty,
            ShipNode: line.ShipNode,
          })),
          TotalNumberOfRecords:
            payload.PromiseLines.PromiseLine.length.toString(),
        },
        AvailabilityBatchFailureSize: '0',
        ReservationBatchFailureSize: '0',
      };

      console.log('ReserveAvailableInventoryEx response:', mockResponse);
      resolve(mockResponse);
    }, 700); // Simulate API delay
  });
};

/**
 * Gets order line details for reserved quantity (existing reservations for the line).
 * Uses mock when API is unavailable.
 */
export const getOrderLineDetailsForReservedQuantity = async (
  payload: OrderTypes.GetOrderLineDetailsForReservedQuantityPayload
): Promise<OrderTypes.GetOrderLineDetailsForReservedQuantityResponse> => {
  try {
    const { data } =
      await apiClient.post<OrderTypes.GetOrderLineDetailsForReservedQuantityResponse>(
        API_ENDPOINTS.ORDERS.GET_ORDER_LINE_DETAILS_FOR_RESERVED_QUANTITY,
        payload
      );
    return data;
  } catch {
    // Mock: return dummy order line details when API unavailable
    const promiseLine = payload.PromiseLines?.PromiseLine?.[0];
    return {
      OrderLineKey: payload.OrderLineKey,
      OrderedQty: promiseLine?.RequiredQty ?? '0',
      ShipNode: payload.ShipNode || 'TE',
      OrderLineReservations: {},
    };
  }
};

/**
 * Finds available inventory (RCN/Tag supplies) for allocation.
 * Uses mock when API is unavailable.
 */
export const findInventoryEx = async (
  payload: OrderTypes.FindInventoryExPayload
): Promise<OrderTypes.FindInventoryExResponse> => {
  try {
    const { data } = await apiClient.post<OrderTypes.FindInventoryExResponse>(
      API_ENDPOINTS.ORDERS.FIND_INVENTORY_EX,
      payload
    );
    return data;
  } catch {
    // Mock: return dummy inventory supplies (nodes + supplies) when API unavailable
    const promiseLine = payload.PromiseLines?.PromiseLine?.[0];
    const itemId = promiseLine?.ItemID ?? '721755';
    const reqQty = promiseLine?.RequiredQty ?? '0.5';
    const shipNode = promiseLine?.ShipNode ?? 'TE';
    return {
      InventorySupplies: {
        Items: {
          Item: [
            {
              ItemID: itemId,
              UnitOfMeasure: promiseLine?.UnitOfMeasure ?? 'YD',
              OrganizationCode: payload.OrganizationCode ?? 'TV',
              ProductClass: promiseLine?.ProductClass ?? 'A',
              Nodes: {
                Node: [
                  {
                    Node: shipNode,
                    Description: '',
                    IdentifiedByParentAs: '',
                    OwnerKey: '',
                    Supplies: {
                      Supply: [
                        {
                          ShipNode: shipNode,
                          AvailableQuantity: reqQty,
                          FirstShipDate: '2026-02-11',
                          LastShipDate: '2028-02-11',
                          Track: 'Y',
                          Tag: {
                            TagNumber: '00000000001149596973',
                            BatchNo: '00000000001149596973',
                            LotAttribute1: 'Y',
                            LotAttribute2: 'N',
                            LotAttribute3: 'A',
                            RevisionNo: 'Y',
                            LotKeyReference: '017067339',
                            LotNumber: '',
                          },
                        },
                        {
                          ShipNode: shipNode,
                          Quantity: '500.00',
                          AvailableQuantity: '500.0',
                          FirstShipDate: '2026-02-11',
                          LastShipDate: '2028-02-11',
                          IsUnplannedSupply: 'N',
                          SoftAssignedQty: '0.00',
                          Track: 'Y',
                          Tag: {
                            TagNumber: '0000000001234567890',
                            BatchNo: '0000000001234567890',
                            RevisionNo: '',
                            LotAttribute1: '',
                            LotAttribute2: '',
                            LotAttribute3: '',
                            LotKeyReference: '',
                            LotNumber: '',
                          },
                        },
                        {
                          ShipNode: shipNode,
                          Quantity: '400.00',
                          AvailableQuantity: '400.0',
                          FirstShipDate: '2026-02-11',
                          LastShipDate: '2028-02-11',
                          IsUnplannedSupply: 'N',
                          SoftAssignedQty: '0.00',
                          Track: 'Y',
                          Tag: {
                            TagNumber: '00000000001234567890',
                            BatchNo: '00000000001234567890',
                            RevisionNo: '',
                            LotAttribute1: '',
                            LotAttribute2: '',
                            LotAttribute3: '',
                            LotKeyReference: '',
                            LotNumber: '',
                          },
                        },
                      ],
                    },
                  },
                ],
              },
            },
          ],
        },
      },
    };
  }
};

/**
 * Adds reservations (Confirm Allocation).
 * Uses mock when API is unavailable.
 */
export const addReservations = async (
  payload: OrderTypes.AddReservationsPayload
): Promise<OrderTypes.AddReservationsResponse> => {
  try {
    const { data } = await apiClient.post<OrderTypes.AddReservationsResponse>(
      API_ENDPOINTS.ORDERS.ADD_RESERVATIONS,
      payload
    );
    return data;
  } catch {
    // Mock: return success-shaped response when API unavailable
    const promiseLine = payload.PromiseLines?.PromiseLine?.[0];
    return {
      AggregateSupplyOfNonRequestedTag:
        payload.AggregateSupplyOfNonRequestedTag,
      IgnoreOrdering: payload.IgnoreOrdering,
      OptimizationType: '01',
      CheckInventory: payload.CheckInventory,
      DisplayLocalizedFieldInLocale: payload.DisplayLocalizedFieldInLocale,
      IsIntendToUpdate: payload.IsIntendToUpdate,
      OrganizationCode: payload.OrganizationCode,
      PromiseLines: {
        PromiseLine: (payload.PromiseLines?.PromiseLine ?? []).map(line => ({
          ReqEndDate: line.ReqEndDate,
          TagNumber: line.Tag?.TagNumber ?? '',
          BundleFulfillmentMode: '01',
          Segment: '',
          NewItemID: '',
          SCAC: '',
          Reservations: {
            QtyToBeReserved: line.RequiredQty,
            TotalReservedQty: line.RequiredQty,
            AvailableQty: line.RequiredQty,
          },
          KitQty: '1.00',
          AutoReplacedByPreferredSubstitute: 'N',
          DistributionRuleId: '',
          ProductClass: line.ProductClass,
          ReqStartDate: line.ReqStartDate,
          FulfillmentType: '',
          CarrierServiceCode: '',
          DeliveryMethod: 'SHP',
          LineId: line.LineId,
          UnitOfMeasure: line.UnitOfMeasure,
          ReceivingNode: '',
          IsBundleParent: 'N',
          ItemID: line.ItemID,
          LevelOfService: '',
          SegmentType: '',
          IsSubOnOrderAllowed: 'N',
          BundleParentLineId: '',
          ItemGroupCode: 'PROD',
          RequiredQty: line.RequiredQty,
          ShipNode: line.ShipNode,
        })),
        TotalNumberOfRecords: String(
          payload.PromiseLines?.PromiseLine?.length ?? 0
        ),
      },
      AvailabilityBatchFailureSize: '0',
      ReservationBatchFailureSize: '0',
    };
  }
};

/**
 * Gets common code list (line or header endpoint by level)
 * @param payload - The common code list request payload
 * @param level - 'line' | 'header' to select endpoint
 * @returns The common code list response
 */
export const getCommonCodeList = async (
  payload: OrderTypes.CommonCodeListPayload,
  level: OrderLevel = 'line'
): Promise<OrderTypes.CommonCodeListResponse> => {
  if (USE_LINE_LEVEL_MOCK) {
    await new Promise(resolve => setTimeout(resolve, 300));
    return getMockCommonCodeListResponse();
  }
  const endpoint =
    level === 'header'
      ? API_ENDPOINTS.ORDERS.GET_COMMON_CODE_LIST_HEADER
      : API_ENDPOINTS.ORDERS.GET_COMMON_CODE_LIST_LINE;
  const { data } = await apiClient.post<OrderTypes.CommonCodeListResponse>(
    endpoint,
    payload
  );
  return data;
};

/**
 * Gets charge category list (line or header endpoint by level)
 * @param payload - The charge category list request payload
 * @param level - 'line' | 'header' to select endpoint
 * @returns The charge category list response
 */
export const getChargeCategoryList = async (
  payload: OrderTypes.ChargeCategoryListPayload,
  level: OrderLevel = 'line'
): Promise<OrderTypes.ChargeCategoryListResponse> => {
  if (USE_LINE_LEVEL_MOCK) {
    await new Promise(resolve => setTimeout(resolve, 300));
    const isDiscount = payload?.IsDiscount ?? 'N';
    return getMockChargeCategoryListResponse(isDiscount);
  }
  const endpoint =
    level === 'header'
      ? API_ENDPOINTS.ORDERS.GET_CHARGE_CATEGORY_LIST_HEADER
      : API_ENDPOINTS.ORDERS.GET_CHARGE_CATEGORY_LIST_LINE;
  const { data } = await apiClient.post<OrderTypes.ChargeCategoryListResponse>(
    endpoint,
    payload
  );
  return data;
};

/**
 * Gets charge name list (line or header endpoint by level)
 * @param payload - The charge name list request payload
 * @param level - 'line' | 'header' to select endpoint
 * @returns The charge name list response
 */
export const getChargeNameList = async (
  payload: OrderTypes.ChargeNameListPayload,
  level: OrderLevel = 'line'
): Promise<OrderTypes.ChargeNameListResponse> => {
  if (USE_LINE_LEVEL_MOCK) {
    await new Promise(resolve => setTimeout(resolve, 300));
    const chargeCategory = payload?.ChargeCategory;
    return getMockChargeNameListResponse(chargeCategory);
  }
  const endpoint =
    level === 'header'
      ? API_ENDPOINTS.ORDERS.GET_CHARGE_NAME_LIST_HEADER
      : API_ENDPOINTS.ORDERS.GET_CHARGE_NAME_LIST_LINE;
  const { data } = await apiClient.post<OrderTypes.ChargeNameListResponse>(
    endpoint,
    payload
  );
  return data;
};

/**
 * Changes order (GRBFFChangeOrder) - line or header endpoint by level
 * @param payload - The change order payload
 * @param level - 'line' | 'header' to select endpoint
 * @returns The change order response
 */
export const changeOrder = async (
  payload: OrderTypes.ChangeOrderPayload,
  level: OrderLevel = 'line'
): Promise<OrderTypes.ChangeOrderResponse> => {
  if (USE_LINE_LEVEL_MOCK) {
    await new Promise(resolve => setTimeout(resolve, 400));
    return { ...payload };
  }
  const endpoint =
    level === 'header'
      ? API_ENDPOINTS.ORDERS.CHANGE_ORDER_HEADER
      : API_ENDPOINTS.ORDERS.CHANGE_ORDER_LINE;
  const { data } = await apiClient.post<OrderTypes.ChangeOrderResponse>(
    endpoint,
    payload
  );
  return data;
};

/**
 * Gets special services list (GRBFFGetSpecialServicesList)
 * @param payload - The special services list request payload
 * @returns The special services list response
 */
export const getSpecialServicesList = async (
  payload: OrderTypes.SpecialServicesListPayload
): Promise<OrderTypes.SpecialServicesListResponse> => {
  if (USE_LINE_LEVEL_MOCK) {
    await new Promise(resolve => setTimeout(resolve, 300));
    return getMockSpecialServicesListResponse();
  }
  const { data } = await apiClient.post<OrderTypes.SpecialServicesListResponse>(
    API_ENDPOINTS.ORDERS.GET_SPECIAL_SERVICES_LIST,
    payload
  );
  return data;
};

/**
 * Gets carrier service list (GRBFFGetCarrierServiceList)
 * @param payload - The carrier service list request payload
 * @returns The carrier service list response
 */
export const getCarrierServiceList = async (
  payload: OrderTypes.CarrierServiceListPayload
): Promise<OrderTypes.CarrierServiceListResponse> => {
  if (USE_LINE_LEVEL_MOCK) {
    await new Promise(resolve => setTimeout(resolve, 300));
    return getMockCarrierServiceListResponse();
  }
  const { data } = await apiClient.post<OrderTypes.CarrierServiceListResponse>(
    API_ENDPOINTS.ORDERS.GET_CARRIER_SERVICE_LIST,
    payload
  );
  return data;
};

/**
 * Gets freight terms list (GRBFFGetFreightTermsList)
 * @param payload - The freight terms list request payload
 * @returns The freight terms list response
 */
export const getFreightTermsList = async (
  payload: OrderTypes.FreightTermsListPayload
): Promise<OrderTypes.FreightTermsListResponse> => {
  if (USE_LINE_LEVEL_MOCK) {
    await new Promise(resolve => setTimeout(resolve, 300));
    return getMockFreightTermsListResponse();
  }
  const { data } = await apiClient.post<OrderTypes.FreightTermsListResponse>(
    API_ENDPOINTS.ORDERS.GET_FREIGHT_TERMS_LIST,
    payload
  );
  return data;
};

/**
 * Gets order list (GRBFFGetOrderList)
 * @param payload - The order list request payload (OrderHeaderKey for single order)
 * @returns The order list response
 */
export const getOrderList = async (
  payload: OrderTypes.OrderListPayload
): Promise<OrderTypes.OrderListResponse> => {
  if (USE_LINE_LEVEL_MOCK) {
    await new Promise(resolve => setTimeout(resolve, 300));
    return getMockOrderListResponse(
      payload?.OrderHeaderKey ?? payload?.FirstOrderHeaderKey
    );
  }
  const { data } = await apiClient.post<OrderTypes.OrderListResponse>(
    API_ENDPOINTS.ORDERS.GET_ORDER_LIST,
    payload
  );
  return data;
};
