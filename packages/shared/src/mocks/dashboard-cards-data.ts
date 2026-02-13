import type { AlertExceptionItem } from '../types/dashboard-cards';

/**
 * Mock data for dashboard cards (alerts and exceptions).
 * Used when USE_MOCK_DASHBOARD_CARDS is true.
 */
export const MOCK_ALERTS_AND_EXCEPTIONS: AlertExceptionItem[] = [
  {
    orderNo: 'WC_4495222',
    orderHeaderKey: '202406201004006165247855',
    exceptionType: 'ORDERHOLDALERTS',
  },
  {
    orderNo: 'WC_4494084',
    orderHeaderKey: '202406201024006165265940',
    exceptionType: 'WEBORDER',
  },
  {
    orderNo: 'WC_4494206',
    orderHeaderKey: '202406200859006165184107',
    exceptionType: 'WEBORDER',
  },
  {
    orderNo: 'WC_4495129',
    orderHeaderKey: '202406200934006165221343',
    exceptionType: 'ORDERHOLDALERTS',
  },
  {
    orderNo: 'WC_4495151',
    orderHeaderKey: '202406200934016165221397',
    exceptionType: 'WEBORDER',
  },
];
