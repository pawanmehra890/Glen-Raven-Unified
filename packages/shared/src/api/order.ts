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
import { useAuthStore } from '../stores';

/** Use mock data for line-level dropdowns (common code, charge category, charge name) until API is ready */
const USE_LINE_LEVEL_MOCK = true;

/** Raw API response shape: { API: { Output: { Order: {...} } } } */
interface CreateDraftOrderRawResponse {
  API?: { Output?: { Order?: OrderTypes.CreateDraftOrderResponse['Order'] } };
  Order?: OrderTypes.CreateDraftOrderResponse['Order'];
}

/**
 * GRBFFCreateDraftOrder – Creates a draft order.
 * Integrated: called when user clicks Create Order; on success navigates to customer-select screen.
 * API: POST {BASE_URL}/BFF/GRBFFCreateDraftOrder
 * Handles both nested (API.Output.Order) and flat (Order) response shapes.
 */
export const createDraftOrder = async (
  payload: OrderTypes.CreateDraftOrderPayload
): Promise<OrderTypes.CreateDraftOrderResponse> => {
  const { data } = await apiClient.post<CreateDraftOrderRawResponse>(
    API_ENDPOINTS.ORDERS.CREATE_DRAFT_ORDER,
    payload
  );
  const order =
    data?.API?.Output?.Order ?? data?.Order ?? ({} as OrderTypes.CreateDraftOrderResponse['Order']);
  return { Order: order };
};

/** Raw API response: { API: { Output: { CustomerList } } } */
interface GetCompleteCustomerListRawResponse {
  API?: { Output?: { CustomerList?: OrderTypes.GetCompleteCustomerListResponse['CustomerList'] } };
  CustomerList?: OrderTypes.GetCompleteCustomerListResponse['CustomerList'];
}

/**
 * Gets complete customer list from GRBFFGetCompleteCustomerList API.
 * Handles both nested (API.Output.CustomerList) and flat (CustomerList) response shapes.
 */
export const getCompleteCustomerList = async (
  payload: OrderTypes.GetCompleteCustomerListPayload
): Promise<OrderTypes.GetCompleteCustomerListResponse> => {
  const { data } = await apiClient.post<GetCompleteCustomerListRawResponse>(
    API_ENDPOINTS.ORDERS.GET_COMPLETE_CUSTOMER_LIST,
    payload
  );
  const customerList =
    data?.API?.Output?.CustomerList ?? data?.CustomerList ?? {
      Customer: [],
      TotalNumberOfRecords: '0',
    };
  return { CustomerList: customerList };
};

/**
 * Modifies fulfillment options
 * @param payload - The fulfillment options payload
 * @returns The modified fulfillment options response
 */
export const modifyFulfillmentOptions = async (
  payload: OrderTypes.ModifyFulfillmentOptionsPayload
): Promise<OrderTypes.ModifyFulfillmentOptionsResponse> => {
  const { data } = await apiClient.post<OrderTypes.ModifyFulfillmentOptionsResponse>(
    API_ENDPOINTS.ORDERS.MODIFY_FULFILLMENT_OPTIONS,
    payload
  );
  return {
    OrderHeaderKey: data?.OrderHeaderKey ?? payload.OrderHeaderKey,
    ...data,
  } as OrderTypes.ModifyFulfillmentOptionsResponse;
};

/** Raw API response: { API: { Output: { ItemList: { Item: [...] } } } } */
interface GetCompleteItemListRawItem {
  ItemID?: string;
  ItemKey?: string;
  UnitOfMeasure?: string;
  PrimaryInformation?: {
    ExtendedDisplayDescription?: string;
    ImageID?: string;
    ImageLocation?: string;
    IsPickupAllowed?: string;
    IsDeliveryAllowed?: string;
    IsShippingAllowed?: string;
    IsValid?: string;
    DefaultProductClass?: string;
  };
  [key: string]: unknown;
}

interface GetCompleteItemListRawResponse {
  API?: {
    Output?: {
      ItemList?: { Item?: GetCompleteItemListRawItem[] };
    };
  };
}

/**
 * Gets complete item list from GRBFFGetCompleteItemList API.
 * Handles nested (API.Output.ItemList.Item) response and maps to UI format.
 */
export const getCompleteItemList = async (
  payload: OrderTypes.GetCompleteItemListPayload
): Promise<OrderTypes.GetCompleteItemListResponse> => {
  const { loginId, userToken } = useAuthStore.getState();
  const fullPayload = { ...payload, loginid: loginId ?? '', token: userToken ?? '' };

  const { data } = await apiClient.post<GetCompleteItemListRawResponse>(
    API_ENDPOINTS.ORDERS.GET_COMPLETE_ITEM_LIST,
    fullPayload
  );

  const raw = data?.API?.Output?.ItemList?.Item;
  const rawItems = Array.isArray(raw) ? raw : raw ? [raw] : [];

  const items = (Array.isArray(rawItems) ? rawItems : []).map(
    (item: GetCompleteItemListRawItem) => {
      const primary = item.PrimaryInformation ?? {};
      const imgBase = primary.ImageLocation || 'https://comqaitemfiles.glenraven.com:7080/images/sm/';
      const imgId = primary.ImageID || item.ItemID || '';
      const imageUrl = imgId ? `${imgBase}${imgId}` : undefined;

      return {
        id: item.ItemKey || item.ItemID || '',
        itemId: item.ItemID || '',
        sku: item.ItemID || '',
        name: primary.ExtendedDisplayDescription || item.ItemID || 'Unknown',
        description: primary.ExtendedDisplayDescription || '',
        color: 'N/A',
        size: 'Standard pack',
        packSize: 'Standard pack',
        unitLabel: item.UnitOfMeasure === 'EA' ? 'Each' : 'Yard',
        uom: item.UnitOfMeasure || 'YD',
        currentPrice: 0,
        originalPrice: 0,
        listPrice: 0,
        salePrice: 0,
        imageUrl,
        images: imageUrl ? [imageUrl] : [],
        inStock: primary.IsValid === 'Y',
        availableQuantity: 0,
        priceTiers: [],
        sidemarks: [] as string[],
      };
    }
  );

  return { items, totalCount: items.length };
};

/**
 * GetFulfillmentOptionsWrapperService – Gets fulfillment options for add-to-cart.
 * Payload matches the old API structure (EvaluateOptions, PromiseLines, EvaluateOrder).
 * Auth (loginid, token) from useAuthStore.
 */
export const getFulfillmentOptionsWrapperService = async (
  payload: OrderTypes.GetFulfillmentOptionsWrapperServicePayload
): Promise<OrderTypes.GetFulfillmentOptionsWrapperServiceResponse> => {
  const { loginId, userToken } = useAuthStore.getState();
  const auth = { loginid: loginId ?? '', token: userToken ?? '' };
  const body = { ...payload, ...auth };

  const { data } =
    await apiClient.post<OrderTypes.GetFulfillmentOptionsWrapperServiceResponse>(
      API_ENDPOINTS.ORDERS.GET_FULFILLMENT_OPTIONS_WRAPPER_SERVICE,
      body
    );
  return data as OrderTypes.GetFulfillmentOptionsWrapperServiceResponse;
};

/**
 * ReserveAvailableInventoryEx – Reserves inventory for the selected Tag/option.
 * Payload is dynamic (PromiseLines, ReservationParameters, ShipToAddress, etc.).
 * Auth (loginid, token) from useAuthStore.
 */
export const reserveAvailableInventoryEx = async (
  payload: OrderTypes.ReserveAvailableInventoryExPayload
): Promise<OrderTypes.ReserveAvailableInventoryExResponse> => {
  const { loginId, userToken } = useAuthStore.getState();
  const body = { ...payload, loginid: loginId ?? '', token: userToken ?? '' };

  const { data } =
    await apiClient.post<OrderTypes.ReserveAvailableInventoryExResponse>(
      API_ENDPOINTS.ORDERS.RESERVE_AVAILABLE_INVENTORY_EX,
      body
    );
  return data as OrderTypes.ReserveAvailableInventoryExResponse;
};

/**
 * GetOrderLineDetailsforReservedQuantity – Gets existing reservations for an order line.
 * Payload is dynamic (OrderLineKey, PromiseLines, ShipNode, etc.).
 * Auth (loginid, token) from useAuthStore.
 */
export const getOrderLineDetailsForReservedQuantity = async (
  payload: OrderTypes.GetOrderLineDetailsForReservedQuantityPayload
): Promise<OrderTypes.GetOrderLineDetailsForReservedQuantityResponse> => {
  const { loginId, userToken } = useAuthStore.getState();
  const body = { ...payload, loginid: loginId ?? '', token: userToken ?? '' };

  const { data } =
    await apiClient.post<OrderTypes.GetOrderLineDetailsForReservedQuantityResponse>(
      API_ENDPOINTS.ORDERS.GET_ORDER_LINE_DETAILS_FOR_RESERVED_QUANTITY,
      body
    );
  return data as OrderTypes.GetOrderLineDetailsForReservedQuantityResponse;
};

/**
 * Finds available inventory (RCN/Tag supplies) for allocation.
 * Uses mock when API is unavailable.
 */
export const findInventoryEx = async (
  payload: OrderTypes.FindInventoryExPayload
): Promise<OrderTypes.FindInventoryExResponse> => {
  try {
    const { loginId, userToken } = useAuthStore.getState();
    const body = { ...payload, loginid: loginId ?? '', token: userToken ?? '' };
    const { data } = await apiClient.post<OrderTypes.FindInventoryExResponse>(
      API_ENDPOINTS.ORDERS.FIND_INVENTORY_EX,
      body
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
    const { loginId, userToken } = useAuthStore.getState();
    const body = { ...payload, loginid: loginId ?? '', token: userToken ?? '' };
    const { data } = await apiClient.post<OrderTypes.AddReservationsResponse>(
      API_ENDPOINTS.ORDERS.ADD_RESERVATIONS,
      body
    );
    return data;
  } catch {
    // Mock: return success-shaped response when API unavailable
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
    await new Promise(resolve => setTimeout(resolve, 50));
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
    await new Promise(resolve => setTimeout(resolve, 50));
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
    await new Promise(resolve => setTimeout(resolve, 50));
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
    await new Promise(resolve => setTimeout(resolve, 50));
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
    await new Promise(resolve => setTimeout(resolve, 50));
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
    await new Promise(resolve => setTimeout(resolve, 50));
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
    await new Promise(resolve => setTimeout(resolve, 50));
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
    await new Promise(resolve => setTimeout(resolve, 50));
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
