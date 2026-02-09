import { CartIcon, TickInsideCircleIcon } from '@/assets/icons';
import Modal from '@/components/dashboard/Modal';
import DataTableList from '@/components/dashboard/table/data-table-list';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

interface OrderTotal {
  id: string;
  subtotal: string;
  totalAdjustments: string;
  taxes: string;
  grandTotal: string;
}

const CreateOrderSuccessModal = () => {
  const [open, setOpen] = useState<boolean>(false);

  // Mock order total data
  const orderTotalData: OrderTotal[] = [
    {
      id: '1',
      subtotal: '$767.98',
      totalAdjustments: '-$5.00',
      taxes: '$61.04',
      grandTotal: '$824.02',
    },
  ];

  const orderTotalColumns = [
    {
      header: 'Subtotal',
      key: 'subtotal',
      width: 'w-1/4',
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
      width: 'w-1/4',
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
      width: 'w-1/4',
      cellClassName: 'text-left',
      headerClassName: 'text-left',
      render: (item: OrderTotal) => (
        <span className="text-gray-600 text-xs font-semibold">
          {item.taxes}
        </span>
      ),
    },
    {
      header: 'Grand Total',
      key: 'grandTotal',
      cellClassName: 'text-left',
      headerClassName: 'text-left',
      render: (item: OrderTotal) => (
        <span className="text-gray-600 text-sm font-extrabold">
          {item.grandTotal}
        </span>
      ),
    },
  ];

  const handleClose = () => {
    setOpen(false);
  };

  const handleCancel = () => {
    setOpen(false);
    console.log('Cancelling create order success');
  };

  const handleConfirm = () => {
    setOpen(false);
    console.log('Confirming create order success');
  };

  return (
    <>
      <Button variant="tertiary" onClick={() => setOpen(true)}>
        Open Create Order Success Modal
      </Button>

      <Modal
        open={open}
        onClose={handleClose}
        onCancel={handleCancel}
        showFooter
        confirmText="Go To Home"
        cancelText="View Order Details"
        onConfirm={handleConfirm}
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

          {/* Customer details - grid layout */}
          <div className="w-full p-5 bg-gray-50 rounded-lg border border-gray-200 flex flex-col gap-4">
            <div className="text-gray-800 text-base font-semibold leading-6">
              Customer
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex flex-col gap-1">
                <span className="text-gray-500 text-sm font-normal leading-5">
                  Customer Name
                </span>
                <span className="text-gray-800 text-sm font-medium leading-5">
                  Anya sharma
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-gray-500 text-sm font-normal leading-5">
                  Payment Terms
                </span>
                <span className="text-gray-800 text-sm font-medium leading-5">
                  Net 30
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-gray-500 text-sm font-normal leading-5">
                  PO Number
                </span>
                <span className="text-zinc-800 text-sm font-semibold leading-5">
                  315156465
                </span>
              </div>
            </div>
          </div>

          {/* Pickup and Instructions - grid layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="p-5 bg-neutral-50 rounded-xl border border-gray-200 flex flex-col gap-3">
              <div className="text-gray-900 text-sm font-bold">
                Pickup Location
              </div>
              <div className="flex flex-col gap-1">
                <div className="text-zinc-800 text-sm font-medium leading-6">
                  North Distribution Center
                </div>
                <div className="text-neutral-500 text-xs font-normal leading-5">
                  123 Market Street Suite 200 Metropolis, CA 90210
                </div>
              </div>
            </div>
            <div className="p-5 bg-neutral-50 rounded-xl border border-gray-200 flex flex-col gap-3">
              <div className="text-gray-900 text-sm font-bold">
                Instructions
              </div>
              <div className="text-neutral-500 text-xs font-normal leading-5">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt
              </div>
            </div>
          </div>

          {/* Order Total */}
          <DataTableList<OrderTotal>
            title="Order Total"
            data={orderTotalData}
            columns={orderTotalColumns}
            showRemoveButton={false}
          />
        </div>
      </Modal>
    </>
  );
};

export default CreateOrderSuccessModal;
