/**
 * Alerts and Exception API types (GRBFFGetExceptionList)
 */

/** Display labels for exception types (alerts and exceptions cards) */
export const EXCEPTION_TYPE_LABELS: Record<string, string> = {
  ORDERHOLDALERTS: 'Order Hold Alert',
  WEBORDER: 'Web Order',
  PAYMENTEXCEPTION: 'Payment Exception',
  YCD_PAYMENT_FAILURE: 'Payment Failure',
  CREDIT_HOLD: 'Credit Hold',
  SHIPMENT_EXCEPTION: 'Shipment Exception',
  RETURN_EXCEPTION: 'Return Exception',
};

/** Flattened alert/exception item for UI consumption */
export interface AlertExceptionItem {
  orderNo: string;
  orderHeaderKey: string;
  exceptionType: string;
  /** ISO date string or ms - when the alert was created (for "time ago" display) */
  createdAt?: string | number;
}

export interface AlertsExceptionInboxItem {
  Order: { OrderNo: string };
  ExceptionType: string;
  OrderNo: string;
  OrderHeaderKey: string;
  /** When the alert/exception was generated (ISO date string, e.g. "2024-07-05T14:03:59-05:00") */
  GeneratedOn?: string;
  /** Optional: when the alert was created (ISO or ms) */
  CreatedDate?: string;
  CreatedAt?: string | number;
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

/** Request body for POST /BFF/landingpage/alertsandexception */
export interface AlertsAndExceptionRequest {
  API: Array<{
    FlowName: string;
    Input: { Inbox: GetAlertsExceptionInput };
  }>;
  loginid?: string;
  token?: string;
}
