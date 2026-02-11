/** Line-level vs header-level order APIs (different endpoints) */
export type OrderLevel = 'line' | 'header';

// Draft Order Types
export interface CreateDraftOrderPayload {}

export interface CreateDraftOrderResponse {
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
export interface GetCompleteCustomerListPayload {
  Customer: {
    CallingOrganizationCode: string;
    MaximumRecords: string;
    QueryTimeout: string;
    BuyerOrganization: {
      ComplexQuery: {
        Operator: string;
        And?: {
          Or?: {
            Exp: {
              Name: string;
              QryType: string;
              Value: string;
            }[];
          };
        };
      };
    };
  };
}

export interface GetCompleteCustomerListResponse {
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
      Contacts: {
        ContactID: string;
        ContactName: string;
        EmailAddress: string;
        PhoneNumber: string;
        Title: string;
        IsPrimary: string;
      }[];
    }>;
    TotalNumberOfRecords: string;
  };
}

// Fulfillment Options Types
export interface ModifyFulfillmentOptionsPayload {
  BillToID: string;
  BuyerOrganizationCode: string;
  CustomerContactID: string;
  CustomerEMailID: string;
  CustomerFirstName: string;
  CustomerLastName: string;
  CustomerPONo: string;
  CustomerPhoneNo: string;
  DisplayLocalizedFieldInLocale: string;
  DocumentType: string;
  DraftOrderFlag: string;
  EnterpriseCode: string;
  IgnoreOrdering: string;
  OrderHeaderKey: string;
  OrderNo: string;
  OrderType: string;
  ShipToID: string;
  TaxExemptFlag: string;
  TaxExemptionCertificate: string;
  Extn: {
    ExtnExportToCountry: string;
    ExtnPreferredDC: string;
  };
  PriceInfo: {
    Currency: string;
  };
  PersonInfoBillTo: {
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
  PersonInfoSoldTo: {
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
  PersonInfoShipTo: {
    AddressLine1: string;
    City: string;
    Country: string;
    DayPhone: string;
    FirstName: string;
    IsAddressVerified: string;
    IsCommercialAddress: string;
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
}

export interface ModifyFulfillmentOptionsResponse {}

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

export interface GetCompleteItemListResponse {}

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

export interface GetOrderLineDetailsForReservedQuantityResponse {}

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
