import { API_ENDPOINTS } from '../constants';
import * as OrderTypes from '../types/orders';
import type { OrderLevel } from '../types/orders';
import {
  getMockCommonCodeListResponse,
  getMockChargeCategoryListResponse,
  getMockChargeNameListResponse,
} from '../mocks/line-level-data';
import { getMockSpecialServicesListResponse } from '../mocks/special-services-data';

import { apiClient } from './index';

/** Use mock data for line-level dropdowns (common code, charge category, charge name) until API is ready */
const USE_LINE_LEVEL_MOCK = true;

/**
 * Creates a draft order
 * @param payload - The order payload
 * @returns The created draft order response
 */
export const createDraftOrder = async (
  payload: OrderTypes.DraftOrderPayload
): Promise<OrderTypes.DraftOrderResponse> => {
  const { data } = await apiClient.post<OrderTypes.DraftOrderResponse>(
    API_ENDPOINTS.ORDERS.CREATE_DRAFT_ORDER,
    payload
  );
  return data;
};

/**
 * Gets complete customer list
 * @param payload - The customer list request payload
 * @returns The customer list response
 */
export const getCompleteCustomerList = async (
  payload: OrderTypes.CustomerListPayload
): Promise<OrderTypes.CustomerListResponse> => {
  const { data } = await apiClient.post<OrderTypes.CustomerListResponse>(
    API_ENDPOINTS.ORDERS.GET_COMPLETE_CUSTOMER_LIST,
    payload
  );
  return data;
};

/**
 * Modifies fulfillment options
 * @param payload - The fulfillment options payload
 * @returns The modified fulfillment options response
 */
export const modifyFulfillmentOptions = async (
  payload: OrderTypes.FulfillmentOptionsPayload
): Promise<OrderTypes.FulfillmentOptionsResponse> => {
  const { data } = await apiClient.post<OrderTypes.FulfillmentOptionsResponse>(
    API_ENDPOINTS.ORDERS.MODIFY_FULFILLMENT_OPTIONS,
    payload
  );
  return data;
};

/**
 * Gets complete item list
 * @param payload - The item list request payload
 * @returns The item list response
 */
export const getCompleteItemList = async (
  payload: OrderTypes.ItemListPayload
): Promise<OrderTypes.ItemListResponse> => {
  const { data } = await apiClient.post<OrderTypes.ItemListResponse>(
    API_ENDPOINTS.ORDERS.GET_COMPLETE_ITEM_LIST,
    payload
  );
  return data;
};

/**
 * Gets fulfillment options wrapper service
 * @param payload - The fulfillment options request payload
 * @returns The fulfillment options response
 */
export const getFulfillmentOptionsWrapperService = async (
  payload: OrderTypes.FulfillmentOptionsPayload
): Promise<OrderTypes.FulfillmentOptionsResponse> => {
  const { data } = await apiClient.post<OrderTypes.FulfillmentOptionsResponse>(
    API_ENDPOINTS.ORDERS.GET_FULFILLMENT_OPTIONS_WRAPPER_SERVICE,
    payload
  );
  return data;
};

/**
 * Reserves available inventory
 * @param payload - The reserve inventory payload
 * @returns The reserve inventory response
 */
export const reserveAvailableInventoryEx = async (
  payload: OrderTypes.ReserveInventoryPayload
): Promise<OrderTypes.ReserveInventoryResponse> => {
  const { data } = await apiClient.post<OrderTypes.ReserveInventoryResponse>(
    API_ENDPOINTS.ORDERS.RESERVE_AVAILABLE_INVENTORY_EX,
    payload
  );
  return data;
};

/**
 * Gets order line details for reserved quantity
 * @param payload - The order line details request payload
 * @returns The order line details response
 */
export const getOrderLineDetailsForReservedQuantity = async (
  payload: OrderTypes.OrderLineDetailsPayload
): Promise<OrderTypes.OrderLineDetailsResponse> => {
  const { data } = await apiClient.post<OrderTypes.OrderLineDetailsResponse>(
    API_ENDPOINTS.ORDERS.GET_ORDER_LINE_DETAILS_FOR_RESERVED_QUANTITY,
    payload
  );
  return data;
};

/**
 * Finds inventory
 * @param payload - The find inventory payload
 * @returns The inventory response
 */
export const findInventoryEx = async (
  payload: OrderTypes.FindInventoryPayload
): Promise<OrderTypes.FindInventoryResponse> => {
  const { data } = await apiClient.post<OrderTypes.FindInventoryResponse>(
    API_ENDPOINTS.ORDERS.FIND_INVENTORY_EX,
    payload
  );
  return data;
};

/**
 * Adds reservations
 * @param payload - The add reservations payload
 * @returns The add reservations response
 */
export const addReservations = async (
  payload: OrderTypes.AddReservationsPayload
): Promise<OrderTypes.AddReservationsResponse> => {
  const { data } = await apiClient.post<OrderTypes.AddReservationsResponse>(
    API_ENDPOINTS.ORDERS.ADD_RESERVATIONS,
    payload
  );
  return data;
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
    const isDiscount = payload?.ChargeCategory?.IsDiscount ?? 'N';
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
    const chargeCategory = payload?.ChargeName?.ChargeCategory;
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
    return { Order: payload.Order };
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
 * Gets carrier service list
 * @param payload - The carrier service list request payload
 * @returns The carrier service list response
 */
export const getCarrierServiceList = async (
  payload: OrderTypes.CarrierServiceListPayload
): Promise<OrderTypes.CarrierServiceListResponse> => {
  const { data } = await apiClient.post<OrderTypes.CarrierServiceListResponse>(
    API_ENDPOINTS.ORDERS.GET_CARRIER_SERVICE_LIST,
    payload
  );
  return data;
};

/**
 * Gets freight terms list
 * @param payload - The freight terms list request payload
 * @returns The freight terms list response
 */
export const getFreightTermsList = async (
  payload: OrderTypes.FreightTermsListPayload
): Promise<OrderTypes.FreightTermsListResponse> => {
  const { data } = await apiClient.post<OrderTypes.FreightTermsListResponse>(
    API_ENDPOINTS.ORDERS.GET_FREIGHT_TERMS_LIST,
    payload
  );
  return data;
};

/**
 * Gets order list
 * @param payload - The order list request payload
 * @returns The order list response
 */
export const getOrderList = async (
  payload: OrderTypes.OrderListPayload
): Promise<OrderTypes.OrderListResponse> => {
  const { data } = await apiClient.post<OrderTypes.OrderListResponse>(
    API_ENDPOINTS.ORDERS.GET_ORDER_LIST,
    payload
  );
  return data;
};
