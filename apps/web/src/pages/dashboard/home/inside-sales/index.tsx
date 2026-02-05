import {
  PricingAndMarginInsideCard,
  CustomerSpanshotCard,
  ActiveQuotesCard,
  SalesAlertAndApprovalCard,
} from '@/components/dashboard/personas/inside-sales';
import {
  BoxIcon,
  CalculatorIcon,
  PlusInsideCircleIcon,
  SearchIcon,
  TickLoopIcon,
  TwoUserIcon,
} from '@/assets/icons/index';
import QuickActions from '@/components/dashboard/quick-action/QuickActions';

const InsideSalesPersona = () => {
  const quickItems = [
    {
      name: 'Create Quote',
      icon: PlusInsideCircleIcon,
      onClick: () => {},
    },
    {
      name: 'Search Quote',
      icon: SearchIcon,
      onClick: () => {},
    },
    {
      name: 'Convert Quote to order',
      icon: TickLoopIcon,
      onClick: () => {},
    },
    {
      name: 'Customer Pricing',
      icon: TwoUserIcon,
      onClick: () => {},
    },
    {
      name: 'Margin Calculator',
      icon: CalculatorIcon,
      onClick: () => {},
    },
    {
      name: 'Product Quick Lookup',
      icon: BoxIcon,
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

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          <PricingAndMarginInsideCard />
          <CustomerSpanshotCard />
          <ActiveQuotesCard />

          <div className="col-span-full">
            <SalesAlertAndApprovalCard />
          </div>
        </div>
      </div>
    </>
  );
};

export default InsideSalesPersona;
