import type { AlertExceptionItem } from '../types/dashboard-cards';

/** Helper: date N ms ago (for mock "time ago" display) */
function msAgo(ms: number): number {
  return Date.now() - ms;
}

/**
 * Mock data for dashboard cards (alerts and exceptions).
 * Used when USE_MOCK_DASHBOARD_CARDS is true.
 * createdAt set so formatTimeAgo shows e.g. "2 min ago", "1 hour ago", "4 hours ago".
 */
export const MOCK_ALERTS_AND_EXCEPTIONS: AlertExceptionItem[] = [
  {
    orderNo: 'ORD-00117',
    orderHeaderKey: '202406201004006165247855',
    exceptionType: 'CREDIT_HOLD',
    createdAt: msAgo(2 * 60 * 1000),
  },
  {
    orderNo: 'ORD-00115',
    orderHeaderKey: '202406201024006165265940',
    exceptionType: 'YCD_PAYMENT_FAILURE',
    createdAt: msAgo(1 * 60 * 60 * 1000),
  },
  {
    orderNo: 'ORD-00114',
    orderHeaderKey: '202406200859006165184107',
    exceptionType: 'SHIPMENT_EXCEPTION',
    createdAt: msAgo(4 * 60 * 60 * 1000),
  },
  {
    orderNo: 'WC_4495129',
    orderHeaderKey: '202406200934006165221343',
    exceptionType: 'ORDERHOLDALERTS',
    createdAt: msAgo(24 * 60 * 60 * 1000),
  },
  {
    orderNo: 'WC_4495151',
    orderHeaderKey: '202406200934016165221397',
    exceptionType: 'RETURN_EXCEPTION',
    createdAt: msAgo(2 * 24 * 60 * 60 * 1000),
  },
];
