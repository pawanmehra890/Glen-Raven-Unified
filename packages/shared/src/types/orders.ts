/** Line-level vs header-level order APIs (different endpoints) */
export type OrderLevel = 'line' | 'header';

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
/** Attribute for OrderBy in common code list request */
export interface CommonCodeOrderByAttribute {
  Desc: string;
  Name: string;
}

/** Request body for GRBFFGetCommonCodeList (flat JSON) */
export interface CommonCodeListPayload {
  CodeType: string;
  DisplayLocalizedFieldInLocale?: string;
  IgnoreOrdering?: string;
  OrderBy?: {
    Attribute: CommonCodeOrderByAttribute;
  };
}

/** Single common code item in the list response */
export interface CommonCodeItem {
  CodeName?: string;
  CodeShortDescription: string;
  CodeValue: string;
}

/** Response from GRBFFGetCommonCodeList (CommonCode array at top level) */
export interface CommonCodeListResponse {
  CommonCode: CommonCodeItem[];
}

// Charge Category List Types
/** Request body for GRBFFGetChargeCategoryList (flat JSON) */
export interface ChargeCategoryListPayload {
  CallingOrganizationCode?: string;
  DisplayLocalizedFieldInLocale?: string;
  DocumentType?: string;
  IgnoreOrdering?: string;
  MaximumRecords?: string;
  IsDiscount: 'Y' | 'N';
}

/** Single charge category item in the list response */
export interface ChargeCategoryItem {
  ChargeCategory: string;
  Description: string;
  IsDiscount: string;
}

/** Response from GRBFFGetChargeCategoryList (ChargeCategory array at top level) */
export interface ChargeCategoryListResponse {
  ChargeCategory: ChargeCategoryItem[];
}

// Charge Name List Types (GRBFFGetChargeNameList)
/** Request body (flat JSON) */
export interface ChargeNameListPayload {
  CallingOrganizationCode?: string;
  ChargeCategory: string;
  DocumentType?: string;
}

/** Single charge name item in the list response */
export interface ChargeNameItem {
  ChargeCategory: string;
  ChargeName: string;
  Description: string;
}

/** Response (ChargeName array at top level) */
export interface ChargeNameListResponse {
  ChargeName: ChargeNameItem[];
}

// Change Order Types (GRBFFChangeOrder)
export interface ChangeOrderLineCharge {
  ChargeCategory: string;
  ChargeName: string;
  ChargePerLine: string | number;
  ChargePerUnit: string | number;
}

export interface ChangeOrderNote {
  ContactReference?: string;
  ContactType?: string;
  NoteText?: string;
  Priority?: string;
  ReasonCode?: string;
  VisibleToAll?: string;
}

export interface ChangeOrderOrderLine {
  OrderLineKey: string;
  LineCharges?: {
    LineCharge: ChangeOrderLineCharge[];
  };
  Notes?: {
    Note: ChangeOrderNote[];
  };
  Extn?: Record<string, string>;
}

/** Header-level charge for GRBFFChangeOrder (HeaderCharges.HeaderCharge) */
export interface ChangeOrderHeaderCharge {
  ChargeAmount: string;
  ChargeCategory: string;
  ChargeName: string;
  ChargeCategoryDescription?: string;
  ChargeNameDescription?: string;
  ChargeNameKey?: string;
  InvoicedChargeAmount?: string;
  IsBillable?: string;
  IsDiscount?: string;
  IsManual?: string;
  IsShippingCharge?: string;
  Reference?: string;
  RemainingChargeAmount?: string;
}

/** Special service action for ChangeOrder */
export interface ChangeOrderSpecialService {
  Action: 'CREATE' | 'MODIFY' | 'DELETE';
  SpecialServicesCode: string;
}

/** Request body for GRBFFChangeOrder (root-level order object, no wrapper) */
export interface ChangeOrderPayload {
  OrderHeaderKey: string;
  IgnoreOrdering?: string;
  DisplayLocalizedFieldInLocale?: string;
  CarrierAccountNo?: string;
  FreightTerms?: string;
  Override?: string;
  SCAC?: string;
  ScacAndService?: string;
  ScacAndServiceKey?: string;
  isShippingChargeApplied?: string;
  HeaderCharges?: {
    HeaderCharge: ChangeOrderHeaderCharge[];
  };
  OrderLines?: {
    OrderLine: ChangeOrderOrderLine[];
  };
  Notes?: {
    Note: ChangeOrderNote[];
  };
  SpecialServices?: {
    SpecialService: ChangeOrderSpecialService[];
  };
  Extn?: Record<string, string>;
}

export interface ChangeOrderResponse {
  OrderHeaderKey?: string;
  [key: string]: unknown;
}

// Special Services List Types (GRBFFGetSpecialServicesList)
/** Request body (flat JSON) */
export interface SpecialServicesListPayload {
  IgnoreOrdering?: string;
}

/** Single special service item in the list response */
export interface SpecialServicesItem {
  Createprogid?: string;
  Createts?: string;
  Createuserid?: string;
  Lockid?: string;
  Modifyprogid?: string;
  Modifyts?: string;
  Modifyuserid?: string;
  SpecialServicesCode: string;
  SpecialServicesDescription: string;
  SpecialServicesKey: string;
}

/** Response (SpecialServices array at top level) */
export interface SpecialServicesListResponse {
  SpecialServices: SpecialServicesItem[];
}

// Carrier Service List Types (GRBFFGetCarrierServiceList)
/** Request body (flat JSON) */
export interface CarrierServiceListPayload {
  DisplayLocalizedFieldInLocale?: string;
  IgnoreOrdering?: string;
  MaximumRecords?: string;
  OrderBy?: {
    Attribute: {
      Name?: string;
      Desc?: string;
    };
  };
}

/** Single carrier service item in the list response */
export interface CarrierServiceItem {
  CarrierServiceKey: string;
  CarrierServiceCode: string;
  CarrierServiceDesc: string;
  SCAC: string;
  SCACDesc: string;
  SCACAndService: string;
  SCACAndServiceDesc: string;
  MaximumTransitDays?: string;
  MinimumTransitDays?: string;
  UsedForOrdering?: string;
  OrganizationCode?: string;
}

/** Response (CarrierService array at top level) */
export interface CarrierServiceListResponse {
  CarrierService: CarrierServiceItem[];
}

// Freight Terms List Types
export interface FreightTermsListPayload {}

export interface FreightTermsListResponse {}

// Order List Types
export interface OrderListPayload {}

export interface OrderListResponse {}
