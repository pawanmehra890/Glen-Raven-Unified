/** Line-level vs header-level order APIs (different endpoints) */
export type OrderLevel = 'line' | 'header';

// Draft Order Types
export interface DraftOrderPayload {}

export interface DraftOrderResponse {}

// Customer List Types
export interface CustomerListPayload {}

export interface CustomerListResponse {}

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

export interface CommonCodeListPayload {
  CommonCode: {
    CodeType: string;
    DisplayLocalizedFieldInLocale?: string;
    IgnoreOrdering?: string;
    OrderBy?: {
      Attribute: CommonCodeOrderByAttribute;
    };
  };
}

/** Single common code item in the list response */
export interface CommonCodeItem {
  CodeName?: string;
  CodeShortDescription: string;
  CodeValue: string;
}

export interface CommonCodeListResponse {
  CommonCodeList: {
    CommonCode: CommonCodeItem[];
  };
}

// Charge Category List Types
export interface ChargeCategoryListPayload {
  ChargeCategory: {
    CallingOrganizationCode?: string;
    DisplayLocalizedFieldInLocale?: string;
    DocumentType?: string;
    IgnoreOrdering?: string;
    MaximumRecords?: string;
    IsDiscount: 'Y' | 'N';
  };
}

/** Single charge category item in the list response */
export interface ChargeCategoryItem {
  ChargeCategory: string;
  Description: string;
  IsDiscount: string;
}

export interface ChargeCategoryListResponse {
  ChargeCategoryList: {
    ChargeCategory: ChargeCategoryItem[];
  };
}

// Charge Name List Types
export interface ChargeNameListPayload {
  ChargeName: {
    CallingOrganizationCode?: string;
    ChargeCategory: string;
    DocumentType?: string;
  };
}

/** Single charge name item in the list response */
export interface ChargeNameItem {
  ChargeCategory: string;
  ChargeName: string;
  Description: string;
}

export interface ChargeNameListResponse {
  ChargeNameList: {
    ChargeName: ChargeNameItem[];
  };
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
}

/** Header-level charge for ChangeOrder (Order.HeaderCharges) */
export interface ChangeOrderHeaderCharge {
  ChargeAmount: string;
  ChargeCategory: string;
  ChargeName: string;
}

/** Special service action for ChangeOrder (e.g. add to order) */
export interface ChangeOrderSpecialService {
  Action: 'CREATE' | 'MODIFY' | 'DELETE';
  SpecialServicesCode: string;
}

export interface ChangeOrderPayload {
  Order: {
    DisplayLocalizedFieldInLocale?: string;
    IgnoreOrdering?: string;
    OrderHeaderKey: string;
    OrderLines?: {
      OrderLine: ChangeOrderOrderLine[];
    };
    HeaderCharges?: {
      HeaderCharge: ChangeOrderHeaderCharge[];
    };
    Notes?: {
      Note: ChangeOrderNote[];
    };
    SpecialServices?: {
      SpecialService: ChangeOrderSpecialService[];
    };
  };
}

export interface ChangeOrderResponse {
  Order?: ChangeOrderPayload['Order'];
}

// Special Services List Types (GRBFFGetSpecialServicesList)
export interface SpecialServicesListPayload {
  SpecialService: {
    IgnoreOrdering?: string;
  };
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

export interface SpecialServicesListResponse {
  SpecialServicesList: {
    SpecialServices: SpecialServicesItem[];
  };
}

// Carrier Service List Types
export interface CarrierServiceListPayload {}

export interface CarrierServiceListResponse {}

// Freight Terms List Types
export interface FreightTermsListPayload {}

export interface FreightTermsListResponse {}

// Order List Types
export interface OrderListPayload {}

export interface OrderListResponse {}
