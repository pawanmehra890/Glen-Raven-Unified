// Draft Order Types
export interface DraftOrderPayload {}

export interface DraftOrderResponse {
  Order: {
    CustomerPONo: string;
    DocumentType: string;
    DraftOrderFlag: string;
    EnterpriseCode: string;
    EntryType: string;
    MaxOrderStatusDesc: string;
    OrderDate: string;
    OrderHeaderKey: string;
    OrderName: string;
    OrderNo: string;
    SellerOrganizationCode: string;
    TaxExemptFlag: string;
    TaxExemptionCertificate: string;
    isHistory: string;
    PriceInfo: {
      Currency: string;
      TotalAmount: string;
    };
  };
}

// Customer List Types
export interface Expression {
  Name: string;
  QryType: string;
  Value: string;
}

export interface ComplexQuery {
  Operator: string;
  And?: {
    Or?: {
      Exp: Expression[];
    };
  };
}

export interface CustomerListPayload {
  Customer: {
    CallingOrganizationCode: string;
    MaximumRecords: string;
    QueryTimeout: string;
    BuyerOrganization: {
      ComplexQuery: ComplexQuery;
    };
  };
}

// this CustomerListResponse is dummy response for testing
export interface CustomerContact {
  ContactID: string;
  ContactName: string;
  EmailAddress: string;
  PhoneNumber: string;
  Title?: string;
  IsPrimary: string;
}

export interface CustomerListResponse {
  CustomerList: {
    Customer: Array<{
      OrganizationCode: string;
      OrganizationName: string;
      BuyerOrganizationCode: string;
      ContactName: string;
      EmailAddress: string;
      PhoneNumber: string;
      AddressLine1: string;
      AddressLine2?: string;
      City: string;
      State: string;
      ZipCode: string;
      Country: string;
      Contacts: CustomerContact[];
    }>;
    TotalNumberOfRecords: string;
  };
}

// Fulfillment Options Types
export interface FulfillmentOptionsPayload {}

export interface FulfillmentOptionsResponse {}

// Item List Types
export interface ItemListPayload {}

export interface ItemListResponse {}

// Reserve Inventory Types
export interface ReserveInventoryPayload {}

export interface ReserveInventoryResponse {}

// Order Line Details Types
export interface OrderLineDetailsPayload {}

export interface OrderLineDetailsResponse {}

// Find Inventory Types
export interface FindInventoryPayload {}

export interface FindInventoryResponse {}

// Add Reservations Types
export interface AddReservationsPayload {}

export interface AddReservationsResponse {}

// Common Code List Types
export interface CommonCodeListPayload {}

export interface CommonCodeListResponse {}

// Charge Category List Types
export interface ChargeCategoryListPayload {}

export interface ChargeCategoryListResponse {}

// Charge Name List Types
export interface ChargeNameListPayload {}

export interface ChargeNameListResponse {}

// Change Order Types
export interface ChangeOrderPayload {}

export interface ChangeOrderResponse {}

// Special Services List Types
export interface SpecialServicesListPayload {}

export interface SpecialServicesListResponse {}

// Carrier Service List Types
export interface CarrierServiceListPayload {}

export interface CarrierServiceListResponse {}

// Freight Terms List Types
export interface FreightTermsListPayload {}

export interface FreightTermsListResponse {}

// Order List Types
export interface OrderListPayload {}

export interface OrderListResponse {}
