import Modal from '@/components/dashboard/Modal';
import Select from '@/components/input/select';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useState } from 'react';

const specialServicesOptions = [
  {
    value: 'declared-value-insurance',
    label: 'Declared Value Insurance',
  },
  {
    label: 'Ship Notification',
    value: 'ship-notification',
  },
  {
    label: 'Adult Singature Required',
    value: 'adult-signature-required',
  },
  {
    label: 'Tagless COD',
    value: 'tagless-cod',
  },
  {
    label: 'Saturday Pickup',
    value: 'saturday-pickup',
  },
  {
    label: 'Return Shipping Label Required',
    value: 'return-shipping-label-required',
  },
  {
    label: 'Indirect Signature Required',
    value: 'indirect-signature-required',
  },
  {
    label: 'Ship Alert Notification for Shipper',
    value: 'ship-alert-notification-for-shipper',
  },
  {
    label: '1ZCOD',
    value: '1zcod',
  },
];

const SpecialServicesModal = () => {
  const [open, setOpen] = useState<boolean>(false);

  const onClose = () => {
    setOpen(false);
  };

  const onCancel = () => onClose();

  const handleApply = () => {
    onClose();
  };

  return (
    <>
      <Button variant={'tertiary'} onClick={() => setOpen(true)}>
        Open Special Services Modal
      </Button>

      <Modal
        open={open}
        onClose={onClose}
        onCancel={onCancel}
        title={'Special Services'}
        showFooter
        confirmText="Apply"
        cancelText="Cancel"
        onConfirm={handleApply}
        maxWidth="max-w-md"
      >
        <div className="space-y-2">
          <Label htmlFor="charge-name" className="block">
            Charge Name <span className="text-destructive-foreground">*</span>
          </Label>
          <Select
            options={specialServicesOptions}
            // value={field.value}
            // onChange={v => field.onChange(v)}
            placeholder={'Select option'}
            showSearch
          />
        </div>
      </Modal>
    </>
  );
};

export default SpecialServicesModal;
