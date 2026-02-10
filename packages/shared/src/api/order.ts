import { API_ENDPOINTS } from '../constants';
import * as OrderTypes from '../types/orders';

import { apiClient } from './index';

/**
 * Creates a draft order
 * @param payload - The order payload
 * @returns The created draft order response
 */
export const createDraftOrder = async (
  payload: OrderTypes.DraftOrderPayload
): Promise<OrderTypes.DraftOrderResponse> => {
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
  payload: OrderTypes.CustomerListPayload
): Promise<OrderTypes.CustomerListResponse> => {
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
          OrganizationCode: "DAVID001",
          OrganizationName: "David's Manufacturing Co.",
          BuyerOrganizationCode: "TV",
          ContactName: "David Johnson",
          EmailAddress: "david.johnson@davidmfg.com",
          PhoneNumber: "+1-555-123-4567",
          AddressLine1: "123 Manufacturing Drive",
          AddressLine2: "Suite 200",
          City: "Charlotte",
          State: "NC",
          ZipCode: "28202",
          Country: "USA",
          Contacts: [
            {
              ContactID: "C001",
              ContactName: "David Johnson",
              EmailAddress: "david.johnson@davidmfg.com",
              PhoneNumber: "+1-555-123-4567",
              Title: "CEO",
              IsPrimary: "Y"
            },
            {
              ContactID: "C002",
              ContactName: "Emily Chen",
              EmailAddress: "emily.chen@davidmfg.com",
              PhoneNumber: "+1-555-123-4568",
              Title: "Sales Manager",
              IsPrimary: "N"
            },
            {
              ContactID: "C003",
              ContactName: "Robert Martinez",
              EmailAddress: "robert.martinez@davidmfg.com",
              PhoneNumber: "+1-555-123-4569",
              Title: "Operations Director",
              IsPrimary: "N"
            }
          ]
        },
        {
          OrganizationCode: "DAVID002",
          OrganizationName: "Davidson Industries",
          BuyerOrganizationCode: "TV",
          ContactName: "Sarah Davidson",
          EmailAddress: "sarah@davidsonindustries.com",
          PhoneNumber: "+1-555-987-6543",
          AddressLine1: "456 Industrial Parkway",
          City: "Greensboro",
          State: "NC",
          ZipCode: "27401",
          Country: "USA",
          Contacts: [
            {
              ContactID: "C004",
              ContactName: "Sarah Davidson",
              EmailAddress: "sarah@davidsonindustries.com",
              PhoneNumber: "+1-555-987-6543",
              Title: "President",
              IsPrimary: "Y"
            },
            {
              ContactID: "C005",
              ContactName: "James Wilson",
              EmailAddress: "james.wilson@davidsonindustries.com",
              PhoneNumber: "+1-555-987-6544",
              Title: "Purchasing Manager",
              IsPrimary: "N"
            }
          ]
        },
        {
          OrganizationCode: "DAVID003",
          OrganizationName: "David & Sons Textiles",
          BuyerOrganizationCode: "TV",
          ContactName: "Michael David",
          EmailAddress: "michael@davidsonstextiles.com",
          PhoneNumber: "+1-555-456-7890",
          AddressLine1: "789 Textile Way",
          AddressLine2: "Building C",
          City: "Burlington",
          State: "NC",
          ZipCode: "27215",
          Country: "USA",
          Contacts: [
            {
              ContactID: "C006",
              ContactName: "Michael David",
              EmailAddress: "michael@davidsonstextiles.com",
              PhoneNumber: "+1-555-456-7890",
              Title: "Owner",
              IsPrimary: "Y"
            },
            {
              ContactID: "C007",
              ContactName: "Lisa Thompson",
              EmailAddress: "lisa.thompson@davidsonstextiles.com",
              PhoneNumber: "+1-555-456-7891",
              Title: "Account Manager",
              IsPrimary: "N"
            },
            {
              ContactID: "C008",
              ContactName: "Kevin Brown",
              EmailAddress: "kevin.brown@davidsonstextiles.com",
              PhoneNumber: "+1-555-456-7892",
              Title: "Logistics Coordinator",
              IsPrimary: "N"
            }
          ]
        }
      ],
      TotalNumberOfRecords: "3"
    }
  };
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
 * Gets common code list
 * @param payload - The common code list request payload
 * @returns The common code list response
 */
export const getCommonCodeList = async (
  payload: OrderTypes.CommonCodeListPayload
): Promise<OrderTypes.CommonCodeListResponse> => {
  const { data } = await apiClient.post<OrderTypes.CommonCodeListResponse>(
    API_ENDPOINTS.ORDERS.GET_COMMON_CODE_LIST,
    payload
  );
  return data;
};

/**
 * Gets charge category list
 * @param payload - The charge category list request payload
 * @returns The charge category list response
 */
export const getChargeCategoryList = async (
  payload: OrderTypes.ChargeCategoryListPayload
): Promise<OrderTypes.ChargeCategoryListResponse> => {
  const { data } = await apiClient.post<OrderTypes.ChargeCategoryListResponse>(
    API_ENDPOINTS.ORDERS.GET_CHARGE_CATEGORY_LIST,
    payload
  );
  return data;
};

/**
 * Gets charge name list
 * @param payload - The charge name list request payload
 * @returns The charge name list response
 */
export const getChargeNameList = async (
  payload: OrderTypes.ChargeNameListPayload
): Promise<OrderTypes.ChargeNameListResponse> => {
  const { data } = await apiClient.post<OrderTypes.ChargeNameListResponse>(
    API_ENDPOINTS.ORDERS.GET_CHARGE_NAME_LIST,
    payload
  );
  return data;
};

/**
 * Changes order
 * @param payload - The change order payload
 * @returns The change order response
 */
export const changeOrder = async (
  payload: OrderTypes.ChangeOrderPayload
): Promise<OrderTypes.ChangeOrderResponse> => {
  const { data } = await apiClient.post<OrderTypes.ChangeOrderResponse>(
    API_ENDPOINTS.ORDERS.CHANGE_ORDER,
    payload
  );
  return data;
};

/**
 * Gets special services list
 * @param payload - The special services list request payload
 * @returns The special services list response
 */
export const getSpecialServicesList = async (
  payload: OrderTypes.SpecialServicesListPayload
): Promise<OrderTypes.SpecialServicesListResponse> => {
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
