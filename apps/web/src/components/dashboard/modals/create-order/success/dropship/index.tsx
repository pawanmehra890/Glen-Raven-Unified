import { Button } from '@/components/ui/button';
import { useState } from 'react';
import CreateOrderSuccessModal, {
  OrderTotal,
} from '@/components/dashboard/modals/create-order/success';

const DropshipSuccessModal = () => {
  const [open, setOpen] = useState<boolean>(false);

  // Mock order total data for dropship
  const orderTotalData: OrderTotal[] = [
    {
      id: '1',
      subtotal: '$1,250.50',
      totalAdjustments: '-$25.00',
      taxes: '$100.04',
      grandTotal: '$1,325.54',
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
        Open Dropship Create Order Success Modal
      </Button>

      <CreateOrderSuccessModal
        open={open}
        onClose={handleClose}
        onCancel={handleCancel}
        onConfirm={handleConfirm}
        orderTotalData={orderTotalData}
      >
        {/* content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
          {/* Vendor Detail */}
          <div className="p-5 bg-white/50 rounded-xl border border-gray-200 flex flex-col gap-3">
            <h3 className="text-gray-900 text-sm font-bold leading-7">
              Vendor Detail
            </h3>
            <div className="flex flex-col gap-1">
              <div className="text-zinc-800 text-sm font-medium leading-6">
                Sunbury Textiles
              </div>
              <div className="text-neutral-500 text-xs font-normal leading-6">
                orders@globaltech.com
              </div>
              <div className="text-neutral-500 text-xs font-normal leading-6">
                (555) 123-4567
              </div>
            </div>
          </div>

          {/* Shipping To */}
          <div className="p-5 bg-white/50 rounded-xl border border-gray-200 flex flex-col gap-3">
            <h3 className="text-gray-900 text-sm font-bold leading-7">
              Shipping To
            </h3>
            <div className="flex flex-col gap-3">
              <div className="text-neutral-500 text-xs font-normal leading-5">
                456 shipping Avenue, San Francisco, CA
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-zinc-800 text-xs font-medium leading-5">
                  Method
                </span>
                <span className="text-neutral-500 text-xs font-normal leading-5">
                  FedX Ground
                </span>
              </div>
            </div>
          </div>

          {/* Instructions */}
          <div className="p-5 bg-white/50 rounded-xl border border-gray-200 flex flex-col gap-3">
            <h3 className="text-gray-900 text-sm font-bold leading-7">
              Instructions
            </h3>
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

export default DropshipSuccessModal;
