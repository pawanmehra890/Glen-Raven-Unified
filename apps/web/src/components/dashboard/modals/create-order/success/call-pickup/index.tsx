import { Button } from '@/components/ui/button';
import { useState } from 'react';
import CreateOrderSuccessModal, {
  OrderTotal,
} from '@/components/dashboard/modals/create-order/success';

const CallPickupSuccessModal = () => {
  const [open, setOpen] = useState<boolean>(false);

  // Mock order total data for call pickup
  const orderTotalData: OrderTotal[] = [
    {
      id: '1',
      subtotal: '$550.00',
      totalAdjustments: '-$10.00',
      taxes: '$44.00',
      grandTotal: '$584.00',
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
        Open Call Pickup Create Order Success Modal
      </Button>

      <CreateOrderSuccessModal
        open={open}
        onClose={handleClose}
        onCancel={handleCancel}
        onConfirm={handleConfirm}
        orderTotalData={orderTotalData}
      >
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
            <div className="text-gray-900 text-sm font-bold">Instructions</div>
            <div className="text-neutral-500 text-xs font-normal leading-5">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt
            </div>
          </div>
        </div>
      </CreateOrderSuccessModal>
    </>
  );
};

export default CallPickupSuccessModal;
