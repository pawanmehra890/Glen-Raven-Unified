/** Line-level vs header-level order APIs (different endpoints) */
export type OrderLevel = 'line' | 'header';

// Draft Order Types – GRBFFCreateDraftOrder
export interface CreateDraftOrderPayload {
  DisplayLocalizedFieldInLocale?: string;
  DocumentType?: string;
  DraftOrderFlag?: string;
  EnterpriseCode?: string;
  EntryType?: string;
  IgnoreOrdering?: string;
  ValidateItem?: string;
  PriceInfo?: { Currency?: string };
  loginid: string;
  token: string;
}

/** API returns nested { API: { Output: { Order: {...} } } } or flat { Order: {...} } */
export interface CreateDraftOrderResponse {
  Order: {
    DocumentType?: string;
    OrderNo?: string;
    OrderHeaderKey?: string;
    EnterpriseCode?: string;
    CustomerPONo?: string;
    DraftOrderFlag?: string;
    EntryType?: string;
    MaxOrderStatusDesc?: string;
    OrderDate?: string;
    OrderName?: string;
    SellerOrganizationCode?: string;
    TaxExemptFlag?: string;
    TaxExemptionCertificate?: string;
    isHistory?: string;
    PriceInfo?: { Currency?: string; TotalAmount?: string };
  };
}

// Customer List Types – flat payload for GRBFFGetCompleteCustomerList
export interface GetCompleteCustomerListPayload {
  CallingOrganizationCode: string;
  MaximumRecords: string;
  QueryTimeout: string;
  BuyerOrganization: {
    ComplexQuery: {
      Operator: string;
      And?: {
        Or?: {
          Exp: Array<{ Name: string; QryType: string; Value: string }>;
        };
      };
    };
  };
  loginid: string;
  token: string;
}

// Address structure used in customer response
export interface CustomerAddress {
  CustomerAdditionalAddressID?: string;
  PersonInfoKey: string;
  AddressLine1: string;
  AddressLine2?: string;
  City: string;
  State: string;
  ZipCode: string;
  Company?: string;
  Country: string;
  CountryDesc?: string;
  DayPhone?: string;
  EMailID?: string;
  FirstName?: string;
  LastName?: string;
  IsCommercialAddress?: string;
  IsAddressVerified?: string;
  IsBillTo?: string;
  IsDefaultBillTo?: string;
  IsShipTo?: string;
  IsDefaultShipTo?: string;
  IsSoldTo?: string;
  IsDefaultSoldTo?: string;
  isHistory?: string;
}

// Customer contact structure
export interface CustomerContact {
  CustomerContactID: string;
  FirstName?: string;
  LastName?: string;
  EmailID?: string;
  DayPhone?: string;
  Status?: string;
  // Can have their own addresses (DefaultBillToAddress, DefaultShipToAddress, DefaultSoldToAddress)
  DefaultBillToAddress?: CustomerAddress;
  DefaultShipToAddress?: CustomerAddress;
  DefaultSoldToAddress?: CustomerAddress;
}

export interface GetCompleteCustomerListResponse {
  CustomerList: {
    Customer: Array<{
      CustomerKey: string;
      CustomerID: string;
      OrganizationCode: string;
      OrganizationName: string;
      BuyerOrganizationCode: string;
      CustomerLevel?: string;
      Status?: string;
      // Customer Level Default Addresses
      DefaultBillToAddress?: CustomerAddress;
      DefaultShipToAddress?: CustomerAddress;
      DefaultSoldToAddress?: CustomerAddress;
      // Customer Contact List
      CustomerContactList?: {
        CustomerContact: CustomerContact[];
      };
    }>;
    TotalNumberOfRecords: string;
  };
}

// Fulfillment Options Types
export interface ModifyFulfillmentOptionsPayload {
  // Required fields
  OrderHeaderKey: string;
  IgnoreOrdering?: string;
  DisplayLocalizedFieldInLocale?: string;

  // For Step 3: Customer Attachment
  BillToID?: string;
  BuyerOrganizationCode?: string;
  CustomerContactID?: string;
  CustomerEMailID?: string;
  CustomerFirstName?: string;
  CustomerLastName?: string;
  CustomerPONo?: string;
  CustomerPhoneNo?: string;
  DocumentType?: string;
  DraftOrderFlag?: string;
  EnterpriseCode?: string;
  OrderNo?: string;
  OrderType?: string;
  ShipToID?: string;
  TaxExemptFlag?: string;
  TaxExemptionCertificate?: string;

  // For Step 4.4: Add Line Item
  DeliveryMethod?: string;
  EntryType?: string;
  IsShipComplete?: string;
  ReqShipDate?: string;
  ShipNode?: string;
  ValidateItems?: string;
  Extn?: {
    ExtnExportToCountry?: string;
    ExtnPreferredDC?: string;
  };
  PriceInfo?: {
    Currency?: string;
  };
  PersonInfoBillTo?: {
    AddressLine1: string;
    AddressLine2: string;
    City: string;
    Company: string;
    Country: string;
    CountryDesc: string;
    DayPhone: string;
    EMailID: string;
    FirstName: string;
    IsCommercialAddress: string;
    LastName: string;
    PersonID: string;
    PersonInfoKey: string;
    State: string;
    ZipCode: string;
    Extn: {
      ExtnIsTaxExempted: string;
      ExtnTaxExemptExpiryDate: string;
      ExtnTaxExemptionCertificate: string;
      ExtnTaxExemptionCode: string;
    };
  };
  PersonInfoSoldTo?: {
    AddressLine1: string;
    City: string;
    Company: string;
    Country: string;
    DayPhone: string;
    EMailID: string;
    FirstName: string;
    IsAddressVerified: string;
    IsCommercialAddress: string;
    LastName: string;
    PersonInfoKey: string;
    State: string;
    ZipCode: string;
    Extn: {
      ExtnIsTaxExempted: string;
      ExtnTaxExemptExpiryDate: string;
      ExtnTaxExemptionCertificate: string;
      ExtnTaxExemptionCode: string;
    };
  };
  loginid?: string;
  token?: string;
  PersonInfoShipTo?: {
    AddressLine1: string;
    AddressLine2: string;
    City: string;
    Company: string;
    Country: string;
    DayPhone: string;
    FirstName: string;
    IsAddressVerified: string;
    IsCommercialAddress: string;
    LastName: string;
    PersonInfoKey: string;
    State: string;
    ZipCode: string;
    Extn: {
      ExtnIsTaxExempted: string;
      ExtnTaxExemptExpiryDate: string;
      ExtnTaxExemptionCertificate: string;
      ExtnTaxExemptionCode: string;
    };
  };

  // For Step 4.4: Add Line Item to Order
  OrderLines?: {
    OrderLine: Array<{
      DeliveryMethod?: string;
      OrderedQty?: string;
      ReqShipDate?: string;
      ShipNode?: string;
      TransactionalLineId?: string;
      ValidateItem?: string;
      OrderLineReservations?: {
        Reset?: string;
        OrderLineReservation?: Array<{
          BatchNo?: string;
          ItemID?: string;
          LotAttribute1?: string;
          LotNumber?: string;
          Node?: string;
          ProductClass?: string;
          Quantity?: string;
          RequestedReservationDate?: string;
          ReservationID?: string;
          RevisionNo?: string;
          TagNumber?: string;
          UnitOfMeasure?: string;
        }>;
      };
      OrderLineTranQuantity?: {
        OrderedQty?: string;
      };
      Extn?: {
        ExtnReqDropShip?: string;
      };
      Item?: {
        ItemID?: string;
        ProductClass?: string;
        UnitOfMeasure?: string;
      };
      LinePriceInfo?: {
        ListPrice?: string;
      };
    }>;
  };
}

export interface ModifyFulfillmentOptionsResponse {
  OrderHeaderKey?: string;
  OrderNo?: string;
}

// Item List Types
export interface GetCompleteItemListPayload {
  GRBFFGetCompleteItem: {
    CallingOrganizationCode: string;
    Currency: string;
    ItemIDQryType: string;
    CustomerInformation: {
      CustomerID: string;
    };
    BarCode: {
      BarCodeData: string;
      BarCodeDataQryType: string;
      BarCodeType: string;
      ContextualInfo: {
        EnterpriseCode: string;
        OrganizationCode: string;
      };
    };
  };
}

export interface GetCompleteItemListResponse {
  items: Array<{
    id: string;
    itemId: string;
    sku: string;
    name: string;
    description: string;
    color?: string;
    size?: string;
    packSize?: string;
    unitLabel: string;
    uom: string;
    currentPrice: number;
    originalPrice: number;
    listPrice: number;
    salePrice: number;
    imageUrl?: string;
    images?: string[];
    inStock: boolean;
    availableQuantity: number;
    priceTiers?: Array<{
      range: string;
      price: string;
    }>;
    sidemarks?: string[];
  }>;
  totalCount: number;
}

// Fulfillment Options Wrapper Service Types
export interface GetFulfillmentOptionsWrapperServicePayload {
  AggregateSupplyOfNonRequestedTag: string;
  DemandType: string;
  IgnoreOrdering: string;
  IgnoreUnpromised: string;
  IsSubstitutionAllowed: string;
  OrganizationCode: string;
  SourcingClassification: string;
  EvaluateOptions: {
    EvaluateOption: Array<{
      DeliveryMethod: string;
      OptionNo: string;
      Node?: string;
      ShipToAddress?: {
        AddressLine1: string;
        AddressLine2: string;
        City: string;
        Company: string;
        Country: string;
        CountryDesc: string;
        DayPhone: string;
        FirstName: string;
        IsAddressVerified: string;
        IsCommercialAddress: string;
        LastName: string;
        PersonInfoKey: string;
        State: string;
        ZipCode: string;
        isHistory: string;
      };
    }>;
  };
  PromiseLines: {
    PromiseLine: Array<{
      ItemID: string;
      LineId: string;
      ProductClass: string;
      ReqEndDate: string;
      ReqStartDate: string;
      RequiredQty: string;
      ShipNode: string;
      UnitOfMeasure: string;
    }>;
  };
  EvaluateOrder: {
    OrderHeaderKey: string;
  };
}

export interface GetFulfillmentOptionsWrapperServiceResponse {
  EvaluateOptions: {
    EvaluateOption: Array<{
      ShipToAddress?: {
        PersonInfoKey: string;
        ZipCode: string;
        Country: string;
      };
      OptionNo: string;
      DeliveryMethod: string;
      Node: string;
    }>;
  };
  OrganizationCode: string;
  PromiseLines: {
    PromiseLine: Array<{
      Options: {
        Option: Array<{
          OptionNo: string;
          ProductAvailableDate: string;
          Assignments: {
            Assignment: Array<{
              Procurements: Record<string, unknown>;
              Quantity: string;
              Supplies: {
                Supply: {
                  TagNumber: string;
                  LastShipDate: string;
                  CapacityReservationEndTimeStamp: string;
                  OrderLineReservationKey: string;
                  Quantity: string;
                  RequestedReservationDate: string;
                  AvailableQuantity: string;
                  ItemID: string;
                  OrderLineReference: string;
                  CapacityReservationDate: string;
                  ConsumedQuantity: string;
                  UOM: string;
                  ConsolidationGroupKey: string;
                  FirstShipDate: string;
                  ReservationID: string;
                  AcrossAllTag: string;
                  DemandType: string;
                  OrganizationCode: string;
                  Tag: {
                    RevisionNo: string;
                    TagNumber: string;
                    BatchNo: string;
                    LotAttribute1: string;
                    LotNumber: string;
                  };
                  ShipNode: string;
                  ProductClass: string;
                  Track: string;
                };
              };
              ShipDate: string;
              ProductAvailDate: string;
              SubstituteItems: Record<string, unknown>;
            }>;
          };
          DeliveryDate: string;
          HasAnyUnavailableQty: string;
          IsUnavailable: string;
        }>;
      };
      LineId: string;
      ReqEndDate: string;
      UnitOfMeasure: string;
      OrderLine: {
        OrderLineKey: string;
      };
      RequiredQty: string;
      BundleFulfillmentMode: string;
      IsBundleParent: string;
      ProductClass: string;
      ItemID: string;
      ReqStartDate: string;
    }>;
  };
  SourcingClassification: string;
}

// Reserve Inventory Types
export interface ReserveAvailableInventoryExPayload {
  AggregateSupplyOfNonRequestedTag: string;
  CheckInventory: string;
  DisplayLocalizedFieldInLocale: string;
  IgnoreOrdering: string;
  IsIntendToUpdate: string;
  OrganizationCode: string;
  ReservationParameters: {
    AllowPartialReservation: string;
    ReservationID: string;
  };
  ShipToAddress: {
    State: string;
  };
  PromiseLines: {
    PromiseLine: Array<{
      ItemID: string;
      LineId: string;
      ProductClass: string;
      ReqEndDate: string;
      ReqStartDate: string;
      RequiredQty: string;
      ShipNode: string;
      UnitOfMeasure: string;
      Tag: {
        BatchNo: string;
        LotAttribute1: string;
        LotNumber: string;
        RevisionNo: string;
        TagNumber: string;
      };
    }>;
  };
}

export interface ReserveAvailableInventoryExResponse {
  AggregateSupplyOfNonRequestedTag: string;
  IgnoreOrdering: string;
  OptimizationType: string;
  CheckInventory: string;
  DisplayLocalizedFieldInLocale: string;
  IsIntendToUpdate: string;
  OrganizationCode: string;
  PromiseLines: {
    PromiseLine: Array<{
      ReqEndDate: string;
      TagNumber: string;
      BundleFulfillmentMode: string;
      Segment: string;
      NewItemID: string;
      SCAC: string;
      Reservations: {
        QtyToBeReserved: string;
        TotalReservedQty: string;
        AvailableQty: string;
      };
      KitQty: string;
      AutoReplacedByPreferredSubstitute: string;
      DistributionRuleId: string;
      ProductClass: string;
      ReqStartDate: string;
      FulfillmentType: string;
      CarrierServiceCode: string;
      DeliveryMethod: string;
      LineId: string;
      UnitOfMeasure: string;
      ReceivingNode: string;
      IsBundleParent: string;
      ItemID: string;
      LevelOfService: string;
      SegmentType: string;
      IsSubOnOrderAllowed: string;
      BundleParentLineId: string;
      ItemGroupCode: string;
      RequiredQty: string;
      ShipNode: string;
    }>;
    TotalNumberOfRecords: string;
  };
  AvailabilityBatchFailureSize: string;
  ReservationBatchFailureSize: string;
}

// Order Line Details Types
export interface GetOrderLineDetailsForReservedQuantityPayload {
  AggregateSupplyOfNonRequestedTag: string;
  DemandType: string;
  IgnoreOrdering: string;
  IgnoreUnpromised: string;
  MaximumRecords: string;
  NAFTAChecked: string;
  NonPFASInventory: string;
  OrderLineKey: string;
  OrganizationCode: string;
  OverrideReservationQuantity: string;
  ShipNode: string;
  PromiseLines: {
    PromiseLine: Array<{
      ItemID: string;
      ProductClass: string;
      RequiredQty: string;
      UnitOfMeasure: string;
    }>;
  };
}

/** Order line details (existing reservation info); API may return full line object */
export interface GetOrderLineDetailsForReservedQuantityResponse {
  OrderLineKey?: string;
  OrderedQty?: string;
  ShipNode?: string;
  OrderLineReservations?: Record<string, unknown>;
  [key: string]: unknown;
}

// Find Inventory Types
export interface FindInventoryExPayload {
  AggregateSupplyOfNonRequestedTag: string;
  IgnoreOrdering: string;
  NonPFASInventory: string;
  OrganizationCode: string;
  PromiseLines: {
    PromiseLine: Array<{
      ItemID: string;
      ProductClass: string;
      RequiredQty: string;
      ShipNode: string;
      UnitOfMeasure: string;
      Tag: {
        LotAttribute1: string;
      };
    }>;
  };
}

export interface FindInventoryExResponse {
  InventorySupplies: {
    Items: {
      Item: Array<{
        ItemID: string;
        UnitOfMeasure: string;
        OrganizationCode: string;
        ProductClass: string;
        Nodes: {
          Node: Array<{
            Node: string;
            Description: string;
            IdentifiedByParentAs: string;
            OwnerKey: string;
            Supplies: {
              Supply: Array<{
                ShipNode: string;
                Quantity?: string;
                AvailableQuantity: string;
                FirstShipDate: string;
                LastShipDate: string;
                IsUnplannedSupply?: string;
                SoftAssignedQty?: string;
                Track: string;
                Tag: {
                  TagNumber: string;
                  BatchNo: string;
                  LotAttribute1: string;
                  LotAttribute2?: string;
                  LotAttribute3?: string;
                  RevisionNo: string;
                  LotKeyReference: string;
                  LotNumber: string;
                };
              }>;
            };
          }>;
        };
      }>;
    };
  };
}

// Add Reservations Types
export interface AddReservationsPayload {
  AggregateSupplyOfNonRequestedTag: string;
  CheckInventory: string;
  DisplayLocalizedFieldInLocale: string;
  IgnoreOrdering: string;
  IsIntendToUpdate: string;
  OrganizationCode: string;
  ReservationParameters: {
    AllowPartialReservation: string;
    ReservationID: string;
  };
  ShipToAddress: {
    State: string;
  };
  PromiseLines: {
    PromiseLine: Array<{
      ItemID: string;
      LineId: string;
      ProductClass: string;
      ReqEndDate: string;
      ReqStartDate: string;
      RequiredQty: string;
      ShipNode: string;
      UnitOfMeasure: string;
      Tag: {
        BatchNo: string;
        LotAttribute1: string;
        LotNumber: string;
        RevisionNo: string;
        TagNumber: string;
      };
    }>;
  };
}

export interface AddReservationsResponse {
  AggregateSupplyOfNonRequestedTag: string;
  IgnoreOrdering: string;
  OptimizationType: string;
  CheckInventory: string;
  DisplayLocalizedFieldInLocale: string;
  IsIntendToUpdate: string;
  OrganizationCode: string;
  PromiseLines: {
    PromiseLine: Array<{
      ReqEndDate: string;
      TagNumber: string;
      BundleFulfillmentMode: string;
      Segment: string;
      NewItemID: string;
      SCAC: string;
      Reservations: {
        QtyToBeReserved: string;
        TotalReservedQty: string;
        AvailableQty: string;
      };
      KitQty: string;
      AutoReplacedByPreferredSubstitute: string;
      DistributionRuleId: string;
      ProductClass: string;
      ReqStartDate: string;
      FulfillmentType: string;
      CarrierServiceCode: string;
      DeliveryMethod: string;
      LineId: string;
      UnitOfMeasure: string;
      ReceivingNode: string;
      IsBundleParent: string;
      ItemID: string;
      LevelOfService: string;
      SegmentType: string;
      IsSubOnOrderAllowed: string;
      BundleParentLineId: string;
      ItemGroupCode: string;
      RequiredQty: string;
      ShipNode: string;
    }>;
    TotalNumberOfRecords: string;
  };
  AvailabilityBatchFailureSize: string;
  ReservationBatchFailureSize: string;
}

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
  loginid: string;
  token: string;
}

/** Single common code item in the list response */
export interface CommonCodeItem {
  CodeName: string;
  CodeShortDescription: string;
  CodeValue: string;
}

/** Response from GRBFFGetCommonCodeList (CommonCode array at top level) */
export interface CommonCodeListResponse {
  API: {
    Name: string;
    Output: {
      CommonCodeList: {
        CommonCode: CommonCodeItem[];
      };
    };
  };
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
  loginid: string;
  token: string;
}

/** Single charge category item in the list response */
export interface ChargeCategoryItem {
  ChargeCategory: string;
  Description: string;
  IsDiscount: string;
}

/** Response from GRBFFGetChargeCategoryList (ChargeCategory array at top level) */
export interface ChargeCategoryListResponse {
  API: {
    Output: {
      ChargeCategoryList: {
        ChargeCategory: ChargeCategoryItem[];
      };
    };
    Name: string;
  };
}

// Charge Name List Types (GRBFFGetChargeNameList)
/** Request body (flat JSON) */
export interface ChargeNameListPayload {
  CallingOrganizationCode?: string;
  ChargeCategory: string;
  DocumentType: string;
  loginid: string;
  token: string;
}

/** Single charge name item in the list response */
export interface ChargeNameItem {
  ChargeCategory: string;
  ChargeName: string;
  Description: string;
}

/** Response (ChargeName array at top level) */
export interface ChargeNameListResponse {
  API: {
    Output: {
      ChargeNameList: {
        ChargeName: ChargeNameItem[];
      };
    };
    Name: string;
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
  CarrierAccountNo?: string;
  FreightTerms?: string;
  IgnoreOrdering?: string;
  OrderHeaderKey: string;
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
  Extn?: Record<string, string>;

  DisplayLocalizedFieldInLocale?: string;
  Notes?: {
    Note: ChangeOrderNote[];
  };
  SpecialServices?: {
    SpecialService: ChangeOrderSpecialService[];
  };
  loginid: string;
  token: string;
}

export interface ChangeOrderResponse {
  OrderHeaderKey?: string;
  [key: string]: unknown;
}

// Special Services List Types (GRBFFGetSpecialServicesList)
/** Request body (flat JSON) */
export interface SpecialServicesListPayload {
  IgnoreOrdering?: string;
  loginid: string;
  token: string;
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
  API: {
    Name: string;
    Output: {
      SpecialServicesList: {
        SpecialServices: SpecialServicesItem[];
      };
    };
  };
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
  loginid: string;
  token: string;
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
  MaximumTransitDays: string;
  MinimumTransitDays: string;
  UsedForOrdering: string;
  OrganizationCode: string;
}

/** Response (CarrierService array at top level) */
export interface CarrierServiceListResponse {
  API: {
    Name: string;
    Output: {
      CarrierServiceList: {
        CarrierService: CarrierServiceItem[];
      };
    };
  };
}

// Freight Terms List Types (GRBFFGetFreightTermsList)
/** Request body (flat JSON) */
export interface FreightTermsListPayload {
  EnterpriseCode?: string;
  MaximumRecords?: string;
  loginid: string;
  token: string;
}

/** Single freight terms item in the list response */
export interface FreightTermsItem {
  FreightTermsKey: string;
  FreightTerms: string;
  Description: string;
  ShortDescription?: string;
  ChargesPaidBy?: string;
  TransportationPreference?: string;
  EnterpriseCode?: string;
}

/** Response (FreightTerms array at top level) */
export interface FreightTermsListResponse {
  API: {
    Name: string;
    Output: {
      FreightTermsList: {
        FreightTerms: FreightTermsItem[];
      };
    };
  };
}

// Order List Types (GRBFFGetOrderList)
/** Request - fetch order(s) by header key(s) or other filters */
export interface OrderListPayload {
  OrderHeaderKey?: string;
  FirstOrderHeaderKey?: string;
  LastOrderHeaderKey?: string;
  DocumentType?: string;
  EnterpriseCode?: string;
  loginid: string;
  token: string;
}

/** Line charge in order line */
export interface OrderListLineCharge {
  ChargeAmount: string;
  ChargeCategory: string;
  ChargeName: string;
  IsDiscount?: string;
  ChargeNameDetails?: { Description?: string };
}

/** Line tax in order line */
export interface OrderListLineTax {
  Tax: string;
  TaxName: string;
}

/** Order line in OrderList response */
export interface OrderListOrderLine {
  OrderHeaderKey: string;
  OrderLineKey: string;
  PrimeLineNo: string;
  SubLineNo: string;
  Status?: string;
  OrderedQty: string;
  OriginalOrderedQty?: string;
  StatusQuantity?: string;
  Item?: {
    ItemID: string;
    ItemDesc?: string;
    ItemShortDesc?: string;
    UnitOfMeasure?: string;
  };
  LinePriceInfo?: {
    UnitPrice?: string;
    ListPrice?: string;
    LineTotal?: string;
    InvoicedLineTotal?: string;
    ActualPricingQty?: string;
    TaxableFlag?: string;
  };
  LineOverallTotals?: {
    ExtendedPrice?: string;
    LineTotal?: string;
    Tax?: string;
    Discount?: string;
    PercentProfitMargin?: string;
  };
  LineCharges?: { LineCharge: OrderListLineCharge[] };
  LineTaxes?: { LineTax: OrderListLineTax[] };
}

/** Header charge in OrderList response */
export interface OrderListHeaderCharge {
  ChargeAmount: string;
  ChargeCategory: string;
  ChargeName: string;
  ChargeNameDetails?: { Description?: string };
}

/** Overall charge total */
export interface OrderListOverallChargeTotal {
  ChargeCategory: string;
  GrandCharges?: string;
  GrandDiscount?: string;
}

/** Order item in OrderList response */
export interface OrderListOrder {
  OrderHeaderKey: string;
  OrderNo?: string;
  DocumentType?: string;
  EnterpriseCode?: string;
  OrderDate?: string;
  OrderType?: string;
  Status?: string;
  OriginalTotalAmount?: string;
  OtherCharges?: string;
  PriceInfo?: {
    Currency?: string;
    EnterpriseCurrency?: string;
    TotalAmount?: string;
    ReportingConversionDate?: string;
    ReportingConversionRate?: string;
  };
  OrderLines?: {
    OrderLine: OrderListOrderLine[];
  };
  OverallTotals?: {
    GrandTotal?: string;
    GrandTax?: string;
    GrandDiscount?: string;
    LineSubTotal?: string;
    OverallChargeTotals?: {
      OverallChargeTotal?: OrderListOverallChargeTotal[];
    };
  };
  HeaderCharges?: {
    HeaderCharge: OrderListHeaderCharge[];
  };
}

/** Response (Order array at top level) */
export interface OrderListResponse {
  Order?: OrderListOrder[];
  FirstOrderHeaderKey?: string;
  LastOrderHeaderKey?: string;
  LastRecordSet?: string;
  TotalNumberOfRecords?: string;
  TotalOrderList?: string;
}
