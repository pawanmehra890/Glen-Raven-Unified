import { AlertCircle, CheckCircle } from 'lucide-react';
import DashboardCard from '@/components/dashboard/DashboardCard';
import {
  CardPrimaryText,
  CardSecondaryText,
} from '@/components/dashboard/DashboardCard';
import Badge from '@/components/badge/badge';
import {
  useAlertsAndExceptions,
  EXCEPTION_TYPE_LABELS,
  useTabsStore,
  formatTimeAgo,
} from '@glen-raven/shared';
import { getTabContent } from '@/utils/tabContentMap';

const getBadgeVariant = (exceptionType: string) => {
  if (
    exceptionType.includes('PAYMENT') ||
    exceptionType.includes('FAILURE') ||
    exceptionType.includes('HOLD')
  ) {
    return 'error';
  }
  if (exceptionType.includes('EXCEPTION') || exceptionType.includes('ALERT')) {
    return 'warning';
  }
  return 'default';
};

interface AlertListCardProps {
  maximumRecords?: number;
  onViewOrder?: (orderNo: string, orderHeaderKey: string) => void;
}

const AlertListCard = ({
  maximumRecords = 5,
  onViewOrder,
}: AlertListCardProps) => {
  const { addTab } = useTabsStore();
  const { data, isLoading, error, refetch } =
    useAlertsAndExceptions(maximumRecords);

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
        <div className="py-8 flex items-center justify-center">
          <div
            className="w-8 h-8 border-2 border-gray-200 border-t-tertiary rounded-full animate-spin"
            aria-label="Loading"
          />
        </div>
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
        <div className="flex flex-col items-center justify-center py-8 px-4 text-center">
          <div className="flex items-center justify-center w-12 h-12 rounded-full bg-red-50 text-red-600 mb-3">
            <AlertCircle className="w-6 h-6" aria-hidden />
          </div>
          <p className="text-sm font-medium text-gray-900 mb-4">
            Couldn’t load alerts
          </p>
          <button
            type="button"
            onClick={() => refetch()}
            className="text-sm font-medium text-tertiary hover:underline focus:outline-none focus:ring-2 focus:ring-tertiary/20 rounded cursor-pointer"
          >
            Try again
          </button>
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
          <div className="flex flex-col items-center justify-center py-8 px-4 text-center">
            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-gray-100 text-gray-400 mb-3">
              <CheckCircle className="w-6 h-6" aria-hidden />
            </div>
            <p className="text-sm font-medium text-gray-900 mb-1">
              No alerts or exceptions
            </p>
          </div>
        ) : (
          items.map((item, idx) => (
            <div
              key={`${item.orderHeaderKey}-${idx}`}
              className="self-stretch inline-flex justify-between items-center"
            >
              <div className="flex-1 inline-flex flex-col justify-start items-start gap-0.5">
                <CardPrimaryText>{item.orderNo}</CardPrimaryText>
                {item.createdAt != null && (
                  <CardSecondaryText className="text-sm text-muted-foreground">
                    {formatTimeAgo(item.createdAt)}
                  </CardSecondaryText>
                )}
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
