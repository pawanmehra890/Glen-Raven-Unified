import OrderSummary, {
  type OrderSummaryItem,
} from '@/components/dashboard/order-tracking/order-summary';
import {
  CircleIcon,
  ListViewIcon,
  PlusBoxIcon,
  CircleCheckIcon,
  PencilIcon,
} from '@/assets/icons';
import { cn } from '@/lib/utils';

export type CreateOrderTaskItem = {
  id: string;
  title: string;
  status: string;
  icon?: React.ReactNode;
  actionLabel?: string; // default: "Add"
  onAction?: () => void;
};

type CreateOrderRightBarProps = {
  summaryItems: OrderSummaryItem[];
  summaryTotal: string;
  tasks?: CreateOrderTaskItem[];
  orderDetails?: {
    payment: string;
    paymentAccount: string;
  };
};

const OrderDetailsCard = ({
  payment,
  paymentAccount,
}: {
  payment: string;
  paymentAccount: string;
}) => {
  return (
    <div className="rounded-xl border border-[#E5E7EB] bg-white px-4 py-3  gap-3">
      <div className="flex items-center gap-2">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#532EF61A] text-tertiary flex-shrink-0">
          <ListViewIcon className="w-4 h-4" color="#532EF6" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-[#111827] mb-2">
            Order Details
          </p>
        </div>
      </div>
      <div className="space-y-[11px] text-xs mt-[12px]">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[#71717A]">Payment</span>
          <span className="text-[#111827] font-medium">{payment}</span>
        </div>
        <div className="flex items-center justify-between gap-2">
          <span className="text-[#71717A]">Payment Account</span>
          <span className="text-[#111827] font-medium truncate">
            {paymentAccount}
          </span>
        </div>
      </div>
    </div>
  );
};

// Small reusable task row: "Special Services / Not started / Add" or "Special Services / Added / Edit"
const CreateOrderTaskRow = ({ task }: { task: CreateOrderTaskItem }) => {
  const actionText = task.actionLabel ?? 'Add';
  const isDone = task.status === 'Added';
  return (
    <div className="flex items-center justify-between gap-3 rounded-lg border border-[#E4E4E7] bg-white px-3 py-2.5">
      <div className="flex items-center gap-3 min-w-0">
        {task.icon && (
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#EEF2FF] text-tertiary flex-shrink-0">
            {task.icon}
          </div>
        )}
        <div className="min-w-0">
          <p className="text-sm font-medium text-[#111827] truncate">
            {task.title}
          </p>
          <p
            className={cn(
              'text-xs mt-0.5 flex items-center gap-1.5',
              isDone ? 'text-[#15803D]' : 'text-[#B91C1C]'
            )}
          >
            {isDone ? (
              <CircleCheckIcon
                className="shrink-0 mt-0.5"
                width={18}
                height={18}
                color="#15803D"
              />
            ) : (
              <CircleIcon
                className="shrink-0 mt-0.5"
                width={20}
                height={20}
                color="#B91C1C"
              />
            )}
            {task.status}
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={task.onAction}
        className={cn(
          'inline-flex items-center gap-1 text-sm font-medium text-[#2563EB] hover:underline shrink-0'
        )}
      >
        {isDone ? (
          <PencilIcon className="w-4 h-4" />
        ) : (
          <PlusBoxIcon className="w-4 h-4" />
        )}
        {actionText}
      </button>
    </div>
  );
};

const CreateOrderRightBar = ({
  summaryItems,
  summaryTotal,
  tasks,
  orderDetails,
}: CreateOrderRightBarProps) => {
  return (
    <div className="bg-[#FFFFFF] border-l border-[#E4E4E7] p-[20px] overflow-y-auto space-y-6">
      {orderDetails && (
        <OrderDetailsCard
          payment={orderDetails.payment}
          paymentAccount={orderDetails.paymentAccount}
        />
      )}
      {tasks && tasks.length > 0 && (
        <div className="space-y-2">
          {tasks.map(task => (
            <CreateOrderTaskRow key={task.id} task={task} />
          ))}
        </div>
      )}
      <OrderSummary items={summaryItems} total={summaryTotal} />
    </div>
  );
};

export default CreateOrderRightBar;
