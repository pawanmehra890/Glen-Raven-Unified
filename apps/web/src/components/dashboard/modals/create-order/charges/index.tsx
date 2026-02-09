import Modal from '@/components/dashboard/Modal';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useState } from 'react';

const ChargesModal = () => {
  const [open, setOpen] = useState<boolean>(false);

  const handleClose = () => {
    setOpen(false);
  };

  const handleCancel = () => {
    setOpen(false);
    console.log('Cancelling payment');
  };

  const handleConfirm = () => {
    setOpen(false);
    console.log('Confirming charges');
  };

  return (
    <>
      <Button variant="tertiary" onClick={() => setOpen(true)}>
        Open Charges Modal
      </Button>
      <Modal
        open={open}
        onClose={handleClose}
        onCancel={handleCancel}
        title={'Charges'}
        showFooter
        confirmText="Next"
        cancelText="Cancel"
        onConfirm={handleConfirm}
      >
        <div className="flex flex-col lg:flex-row gap-5 w-full">
          {/* Left Section - Vendor Packing and Freight Details */}
          <div className="flex-1 p-5 bg-white rounded-md border border-slate-200 flex flex-col gap-6">
            <h3 className="text-zinc-800 text-sm font-medium leading-6">
              Vendor Packing and Freight Details
            </h3>
            <div className="flex flex-col gap-4">
              {/* Shipping Method */}
              <div className="flex flex-col gap-2">
                <Label htmlFor="shipping-method">Shipping Method</Label>
                <Input
                  id="shipping-method"
                  type="text"
                  placeholder="Enter shipping method"
                />
              </div>

              {/* Prepay & Add */}
              <div className="flex flex-col gap-2">
                <Label htmlFor="prepay-add">Prepay &amp; Add</Label>
                <Input
                  id="prepay-add"
                  type="text"
                  placeholder="Enter prepay and add"
                />
              </div>

              {/* Freight Terms */}
              <div className="flex flex-col gap-2">
                <Label htmlFor="freight-terms">Freight Terms</Label>
                <Input
                  id="freight-terms"
                  type="text"
                  placeholder="Enter freight terms"
                />
              </div>
            </div>
          </div>

          {/* Right Section - Vendor Contact and Expected Ship Date */}
          <div className="flex-1 flex flex-col gap-5">
            {/* Vendor Contact */}
            <div className="p-5 bg-white rounded-md border border-slate-200 flex flex-col gap-3">
              <h3 className="text-zinc-800 text-sm font-medium leading-6">
                Vendor Contact
              </h3>
              <div className="flex flex-col gap-1.5">
                <div className="flex flex-col gap-2">
                  <span className="text-zinc-800 text-sm font-semibold leading-5">
                    Email
                  </span>
                  <span className="text-slate-600 text-base font-normal leading-6">
                    orders@globaltech.com
                  </span>
                </div>
                <div className="flex flex-col gap-2">
                  <span className="text-zinc-800 text-sm font-semibold leading-5">
                    Phone
                  </span>
                  <span className="text-slate-600 text-base font-normal leading-6">
                    (555) 123-4567
                  </span>
                </div>
              </div>
            </div>

            {/* Expected Ship Date */}
            <div className="p-5 bg-white rounded-md border border-slate-200 flex flex-col gap-3">
              <h3 className="text-zinc-800 text-sm font-medium leading-6">
                Expected Ship Date
              </h3>
              <div className="flex flex-col gap-2">
                <Label htmlFor="freight-terms">Freight Terms</Label>
                <Input
                  id="freight-terms"
                  type="text"
                  placeholder="Enter freight terms"
                />
              </div>
            </div>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default ChargesModal;
