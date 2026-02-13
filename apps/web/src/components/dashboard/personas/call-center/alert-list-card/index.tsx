import DashboardCard from '@/components/dashboard/DashboardCard';
import {
  CardPrimaryText,
  CardSecondaryText,
} from '@/components/dashboard/DashboardCard';
import Badge from '@/components/badge/badge';
import { useAlertsAndExceptions } from '@glen-raven/shared/hooks';
import { getTabContent } from '@/utils/tabContentMap';
import { useTabsStore } from '@glen-raven/shared';

const EXCEPTION_TYPE_LABELS: Record<string, string> = {
  ORDERHOLDALERTS: 'Order Hold Alert',
  WEBORDER: 'Web Order',
  PAYMENTEXCEPTION: 'Payment Exception',
  YCD_PAYMENT_FAILURE: 'Payment Failure',
};

const getBadgeVariant = (exceptionType: string) => {
  if (
    exceptionType.includes('PAYMENT') ||
    exceptionType.includes('FAILURE') ||
    exceptionType.includes('HOLD')
  ) {
    return 'error';
  }
  if (
    exceptionType.includes('EXCEPTION') ||
    exceptionType.includes('ALERT')
  ) {
    return 'warning';
  }
  return 'default';
};

interface AlertListCardProps {
  maximumRecords?: number;
  onViewOrder?: (orderNo: string, orderHeaderKey: string) => void;
}

const AlertListCard = ({
  maximumRecords = 10,
  onViewOrder,
}: AlertListCardProps) => {
  const { addTab } = useTabsStore();
  const { data, isLoading, error } = useAlertsAndExceptions(maximumRecords);

  const handleViewOrder = (orderNo: string, orderHeaderKey: string) => {
    if (onViewOrder) {
      onViewOrder(orderNo, orderHeaderKey);
      return;
    }
    const tabId = `order-${orderHeaderKey}`;
    const tabContent = getTabContent('ordertracking');
    addTab({
      id: tabId,
      title: `Order ${orderNo}`,
      content: tabContent || undefined,
      data: { orderHeaderKey, orderNo },
    });
  };

  if (isLoading) {
    return (
      <DashboardCard
        title="Open Alerts & Exception"
        showViewAll={false}
        wrapperClassName="w-full"
      >
        <div className="py-4 text-sm text-gray-500">Loading...</div>
      </DashboardCard>
    );
  }

  if (error) {
    return (
      <DashboardCard
        title="Open Alerts & Exception"
        showViewAll={false}
        wrapperClassName="w-full"
      >
        <div className="py-4 text-sm text-red-600">
          Failed to load alerts. Please try again.
        </div>
      </DashboardCard>
    );
  }

  const items = data?.items ?? [];

  return (
    <DashboardCard
      title="Open Alerts & Exception"
      showViewAll={false}
      wrapperClassName="w-full"
    >
      <div className="self-stretch flex flex-col justify-start items-start gap-4">
        {items.length === 0 ? (
          <div className="py-4 text-sm text-gray-500">
            No alerts or exceptions at this time.
          </div>
        ) : (
          items.map((item, idx) => (
            <div
              key={`${item.orderHeaderKey}-${idx}`}
              className="self-stretch inline-flex justify-between items-center"
            >
              <div className="flex-1 inline-flex flex-col justify-start items-start">
                <CardPrimaryText>Order: {item.orderNo}</CardPrimaryText>
                <CardSecondaryText>
                  {EXCEPTION_TYPE_LABELS[item.exceptionType] ??
                    item.exceptionType.replace(/_/g, ' ')}
                </CardSecondaryText>
              </div>

              <div className="flex items-center gap-4">
                <Badge
                  title={
                    EXCEPTION_TYPE_LABELS[item.exceptionType] ??
                    item.exceptionType.replace(/_/g, ' ')
                  }
                  variant={getBadgeVariant(item.exceptionType)}
                />
                <button
                  type="button"
                  onClick={() =>
                    handleViewOrder(item.orderNo, item.orderHeaderKey)
                  }
                  className="inline-flex items-center justify-center bg-tertiary text-tertiary-foreground hover:bg-tertiary/90 rounded-lg h-10 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-tertiary/40 cursor-pointer"
                >
                  View Order
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </DashboardCard>
  );
};
export default AlertListCard;
