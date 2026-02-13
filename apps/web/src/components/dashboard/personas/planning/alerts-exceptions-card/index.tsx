import DashboardCard, {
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

interface AlertsExceptionsCardProps {
  maximumRecords?: number;
}

export default function AlertsExceptionsCard({
  maximumRecords = 10,
}: AlertsExceptionsCardProps) {
  const { addTab } = useTabsStore();
  const { data, isLoading, error } = useAlertsAndExceptions(maximumRecords);

  const handleViewOrder = (orderNo: string, orderHeaderKey: string) => {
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
        title="Alerts & Exceptions"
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
        title="Alerts & Exceptions"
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
  const uniqueTypes = [...new Set(items.map(i => i.exceptionType))];

  return (
    <DashboardCard
      title="Alerts & Exceptions"
      showViewAll={false}
      wrapperClassName="w-full"
    >
      <div className="flex flex-col gap-4">
        {uniqueTypes.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {uniqueTypes.map(type => (
              <Badge
                key={type}
                variant="default"
                title={
                  EXCEPTION_TYPE_LABELS[type] ?? type.replace(/_/g, ' ')
                }
              />
            ))}
          </div>
        )}

        <div className="w-full">
          <div className="flex flex-col">
            {items.length === 0 ? (
              <div className="py-4 text-sm text-gray-500">
                No alerts or exceptions at this time.
              </div>
            ) : (
              items.map((item, idx) => (
                <div
                  key={`${item.orderHeaderKey}-${idx}`}
                  className={`py-4 flex items-center justify-between ${
                    idx !== items.length - 1 ? 'border-b border-gray-100' : ''
                  }`}
                >
                  <div>
                    <CardPrimaryText className="mb-1">
                      Ref: {item.orderNo}
                    </CardPrimaryText>
                    <CardSecondaryText>
                      {EXCEPTION_TYPE_LABELS[item.exceptionType] ??
                        item.exceptionType.replace(/_/g, ' ')}
                    </CardSecondaryText>
                  </div>

                  <div className="text-right">
                    <button
                      type="button"
                      onClick={() =>
                        handleViewOrder(item.orderNo, item.orderHeaderKey)
                      }
                      className="text-sm text-tertiary hover:underline"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </DashboardCard>
  );
}
