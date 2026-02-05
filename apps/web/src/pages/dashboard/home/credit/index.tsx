import {
  CreditHoldCard,
  PaymentAuthFailuresCard,
  ResolvedCreditHoldsCard,
  RefundLifecycleCard,
  AlertsExceptionsCard,
} from '@/components/dashboard/personas/credit';
import {
  CircleWithExclamationMarkIcon,
  LeftRightArrowIcon,
  OrderDocumentIcon,
  PaperWithTickIcon,
  TriangleWithExclamationMarkIcon,
  UserSettingIcon,
} from '@/assets/icons/index';
import QuickActions from '@/components/dashboard/quick-action/QuickActions';

const CreditPersona = () => {
  const quickItems = [
    {
      name: 'Credit Hold Queue',
      icon: PaperWithTickIcon,
      onClick: () => {},
    },
    {
      name: 'Payment Failures',
      icon: CircleWithExclamationMarkIcon,
      onClick: () => {},
    },
    {
      name: 'Credit Profile',
      icon: UserSettingIcon,
      onClick: () => {},
    },
    {
      name: 'Refund / Credit Notes',
      icon: OrderDocumentIcon,
      onClick: () => {},
    },
    {
      name: 'Payment Method Overrides',
      icon: LeftRightArrowIcon,
      onClick: () => {},
    },
    {
      name: 'Financial Alerts',
      icon: TriangleWithExclamationMarkIcon,
      onClick: () => {},
    },
  ];

  return (
    <>
      <div className="p-6 space-y-8">
        <QuickActions
          items={quickItems}
          listContainerClassNames="lg:grid-cols-6"
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <CreditHoldCard />
          <PaymentAuthFailuresCard />
          <ResolvedCreditHoldsCard />

          <div className="lg:col-span-3 grid grid-cols-1 lg:grid-cols-2 gap-6">
            <RefundLifecycleCard />
            <AlertsExceptionsCard />
          </div>
        </div>
      </div>
    </>
  );
};

export default CreditPersona;
