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
      OrderNo: Date.now().toString().slice(-7),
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

  // Static response for testing
  return {
    CustomerList: {
      Customer: [
        {
          OrganizationCode: 'DAVID001',
          OrganizationName: "David's Manufacturing Co.",
          BuyerOrganizationCode: 'TV',
          ContactName: 'David Johnson',
          EmailAddress: 'david.johnson@davidmfg.com',
          PhoneNumber: '+1-555-123-4567',
          AddressLine1: '123 Manufacturing Drive',
          AddressLine2: 'Suite 200',
          City: 'Charlotte',
          State: 'NC',
          ZipCode: '28202',
          Country: 'USA',
          Contacts: [
            {
              ContactID: 'C001',
              ContactName: 'David Johnson',
              EmailAddress: 'david.johnson@davidmfg.com',
              PhoneNumber: '+1-555-123-4567',
              Title: 'CEO',
              IsPrimary: 'Y',
            },
            {
              ContactID: 'C002',
              ContactName: 'Emily Chen',
              EmailAddress: 'emily.chen@davidmfg.com',
              PhoneNumber: '+1-555-123-4568',
              Title: 'Sales Manager',
              IsPrimary: 'N',
            },
            {
              ContactID: 'C003',
              ContactName: 'Robert Martinez',
              EmailAddress: 'robert.martinez@davidmfg.com',
              PhoneNumber: '+1-555-123-4569',
              Title: 'Operations Director',
              IsPrimary: 'N',
            },
          ],
        },
        {
          OrganizationCode: 'DAVID002',
          OrganizationName: 'Davidson Industries',
          BuyerOrganizationCode: 'TV',
          ContactName: 'Sarah Davidson',
          EmailAddress: 'sarah@davidsonindustries.com',
          PhoneNumber: '+1-555-987-6543',
          AddressLine1: '456 Industrial Parkway',
          City: 'Greensboro',
          State: 'NC',
          ZipCode: '27401',
          Country: 'USA',
          Contacts: [
            {
              ContactID: 'C004',
              ContactName: 'Sarah Davidson',
              EmailAddress: 'sarah@davidsonindustries.com',
              PhoneNumber: '+1-555-987-6543',
              Title: 'President',
              IsPrimary: 'Y',
            },
            {
              ContactID: 'C005',
              ContactName: 'James Wilson',
              EmailAddress: 'james.wilson@davidsonindustries.com',
              PhoneNumber: '+1-555-987-6544',
              Title: 'Purchasing Manager',
              IsPrimary: 'N',
            },
          ],
        },
        {
          OrganizationCode: 'DAVID003',
          OrganizationName: 'David & Sons Textiles',
          BuyerOrganizationCode: 'TV',
          ContactName: 'Michael David',
          EmailAddress: 'michael@davidsonstextiles.com',
          PhoneNumber: '+1-555-456-7890',
          AddressLine1: '789 Textile Way',
          AddressLine2: 'Building C',
          City: 'Burlington',
          State: 'NC',
          ZipCode: '27215',
          Country: 'USA',
          Contacts: [
            {
              ContactID: 'C006',
              ContactName: 'Michael David',
              EmailAddress: 'michael@davidsonstextiles.com',
              PhoneNumber: '+1-555-456-7890',
              Title: 'Owner',
              IsPrimary: 'Y',
            },
            {
              ContactID: 'C007',
              ContactName: 'Lisa Thompson',
              EmailAddress: 'lisa.thompson@davidsonstextiles.com',
              PhoneNumber: '+1-555-456-7891',
              Title: 'Account Manager',
              IsPrimary: 'N',
            },
            {
              ContactID: 'C008',
              ContactName: 'Kevin Brown',
              EmailAddress: 'kevin.brown@davidsonstextiles.com',
              PhoneNumber: '+1-555-456-7892',
              Title: 'Logistics Coordinator',
              IsPrimary: 'N',
            },
          ],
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

  // Ignore payload for static response
  void payload;

  // Simulate API delay for testing (1 second)
  await new Promise(resolve => setTimeout(resolve, 1000));

  // Static response for testing
  return {};
};

/**
 * Gets complete item list
 * @param payload - The item list request payload
 * @returns The item list response
 */
export const getCompleteItemList = async (
  payload: OrderTypes.GetCompleteItemListPayload
): Promise<OrderTypes.GetCompleteItemListResponse> => {
  const { data } = await apiClient.post<OrderTypes.GetCompleteItemListResponse>(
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
  payload: OrderTypes.GetFulfillmentOptionsWrapperServicePayload
): Promise<OrderTypes.GetFulfillmentOptionsWrapperServiceResponse> => {
  const { data } =
    await apiClient.post<OrderTypes.GetFulfillmentOptionsWrapperServiceResponse>(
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
  payload: OrderTypes.ReserveAvailableInventoryExPayload
): Promise<OrderTypes.ReserveAvailableInventoryExResponse> => {
  const { data } =
    await apiClient.post<OrderTypes.ReserveAvailableInventoryExResponse>(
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
  payload: OrderTypes.GetOrderLineDetailsForReservedQuantityPayload
): Promise<OrderTypes.GetOrderLineDetailsForReservedQuantityResponse> => {
  const { data } =
    await apiClient.post<OrderTypes.GetOrderLineDetailsForReservedQuantityResponse>(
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
  payload: OrderTypes.FindInventoryExPayload
): Promise<OrderTypes.FindInventoryExResponse> => {
  const { data } = await apiClient.post<OrderTypes.FindInventoryExResponse>(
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
