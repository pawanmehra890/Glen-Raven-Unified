import { CartIcon, TickInsideCircleIcon } from '@/assets/icons';
import Modal from '@/components/dashboard/Modal';
import DataTableList from '@/components/dashboard/table/data-table-list';

export interface OrderTotal {
  id: string;
  subtotal: string;
  totalAdjustments: string;
  taxes: string;
  grandTotal: string;
}

interface ICreateOrderSuccessModalProps {
  open: boolean;
  onClose: () => void;
  onCancel: () => void;
  onConfirm: () => void;
  children: React.ReactNode;
  orderTotalData?: OrderTotal[];
}

const orderTotalColumns = [
  {
    header: 'Subtotal',
    key: 'subtotal',
    width: 'flex-1',
    cellClassName: 'text-left',
    headerClassName: 'text-left',
    render: (item: OrderTotal) => (
      <span className="text-gray-600 text-sm font-semibold">
        {item.subtotal}
      </span>
    ),
  },
  {
    header: 'Total Adjustments',
    key: 'totalAdjustments',
    width: 'flex-1',
    cellClassName: 'text-left',
    headerClassName: 'text-left',
    render: (item: OrderTotal) => (
      <span className="text-gray-600 text-xs font-semibold">
        {item.totalAdjustments}
      </span>
    ),
  },
  {
    header: 'Taxes',
    key: 'taxes',
    width: 'flex-1',
    cellClassName: 'text-center',
    headerClassName: 'text-center',
    render: (item: OrderTotal) => (
      <span className="text-gray-600 text-xs font-semibold">{item.taxes}</span>
    ),
  },
  {
    header: 'Grand Total',
    key: 'grandTotal',

    // 👇 NOT flex-1
    width: 'w-[140px] shrink-0',

    headerClassName: '',
    cellClassName: '-',

    render: (item: OrderTotal) => (
      <span className="text-gray-600 text-sm font-extrabold">
        {item.grandTotal}
      </span>
    ),
  },
];

const CreateOrderSuccessModal: React.FC<ICreateOrderSuccessModalProps> = ({
  open,
  onClose,
  onCancel,
  onConfirm,
  children,
  orderTotalData,
}) => {
  return (
    <>
      <Modal
        open={open}
        onClose={onClose}
        onCancel={onCancel}
        maxWidth="max-w-[788px]"
        showFooter
        confirmText="Go To Home"
        cancelText="View Order Details"
        onConfirm={onConfirm}
      >
        <div className="space-y-6">
          {/* Success header */}
          <div className="flex flex-col items-center gap-0.5">
            <div className="flex flex-col items-center gap-1.5">
              <div className="w-10 h-10 bg-green-800/10 text-green-800 rounded-full flex justify-center items-center">
                <TickInsideCircleIcon className="w-4 h-4" />
              </div>
              <div className="text-neutral-800 text-xl font-semibold leading-8">
                Order Created Successfully
              </div>
            </div>
            <div className="text-gray-600 text-sm font-normal leading-5 text-center">
              Your order has been successfully processed and confirmed.
            </div>
          </div>
          {/* Order ID and metadata */}
          <div className="flex flex-col items-center gap-3">
            <div className="flex justify-center items-center gap-3">
              <div className="w-7 h-7 bg-tertiary/10 text-tertiary rounded-full flex justify-center items-center">
                <CartIcon className="w-4 h-4" />
              </div>
              <div className="text-gray-700 text-sm font-semibold leading-4">
                Order ID #12232345
              </div>
            </div>
            <div className="flex items-center gap-3 flex-wrap justify-center">
              <div className="text-gray-500 text-sm font-medium leading-4">
                Created By : Johnathan Smith
              </div>
              <div className="text-gray-500 text-sm font-medium leading-4">
                Mon, 28 May 10:30 AM
              </div>
            </div>
          </div>

          {children}

          {/* Order Total */}
          <DataTableList<OrderTotal>
            title="Order Total"
            data={orderTotalData || []}
            columns={orderTotalColumns}
            showRemoveButton={false}
          />
        </div>
      </Modal>
    </>
  );
};

export default CreateOrderSuccessModal;
