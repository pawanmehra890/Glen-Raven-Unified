/**
 * Alerts and Exception API types (GRBFFGetExceptionList)
 */

/** Flattened alert/exception item for UI consumption */
export interface AlertExceptionItem {
  orderNo: string;
  orderHeaderKey: string;
  exceptionType: string;
}

export interface AlertsExceptionInboxItem {
  Order: { OrderNo: string };
  ExceptionType: string;
  OrderNo: string;
  OrderHeaderKey: string;
}

export interface AlertsExceptionInboxList {
  LastInboxKey: string;
  TotalNumberOfRecords: string;
  Inbox: AlertsExceptionInboxItem[];
}

export interface GetAlertsExceptionResponse {
  API: {
    Output: {
      InboxList: AlertsExceptionInboxList;
    };
    Name: string;
  };
}

export interface GetAlertsExceptionInput {
  MaximumRecords?: string;
  OrderHeaderKey?: string;
  OrderHeaderKeyQryType?: string;
}
