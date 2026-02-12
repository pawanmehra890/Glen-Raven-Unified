import Modal from '@/components/dashboard/Modal';
import Select from '@/components/input/select';
import DataTableList from '@/components/dashboard/table/data-table-list';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useState } from 'react';

interface AddedCharge {
  id: string;
  chargeCategory: string;
  chargeName: string;
  chargeAmount: string;
  note: string;
  highPriority: boolean;
  internal: boolean;
}

const contactTypeOptions = [
  { value: 'email', label: 'Email' },
  { value: 'phone', label: 'Phone' },
  { value: 'sms', label: 'SMS' },
];

const chargeCategoryOptions = [
  { value: 'shipping', label: 'Shipping' },
  { value: 'handling', label: 'Handling' },
  { value: 'insurance', label: 'Insurance' },
];

const chargeNameOptions = [
  { value: 'express', label: 'Express Delivery' },
  { value: 'standard', label: 'Standard Delivery' },
  { value: 'overnight', label: 'Overnight Delivery' },
];

const ChargesModal = () => {
  const [open, setOpen] = useState<boolean>(false);
  const [contactInfo, setContactInfo] = useState({
    contactType: '',
    contactDetails: '',
  });
  const [addedCharges, setAddedCharges] = useState<AddedCharge[]>([]);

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

  const handleRemoveCharge = (id: string | number) => {
    setAddedCharges(prev => prev.filter(c => c.id !== String(id)));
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

          <div className="col-span-12 space-y-2 text-end">
            <Button type="submit" variant={'outline'}>
              Add Charge
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-4">
          <div className="col-span-12 md:col-span-6 space-y-2">
            <Label htmlFor="contact-type" className="block">
              Contact Type{' '}
            </Label>
            <Select
              options={contactTypeOptions}
              value={contactInfo.contactType}
              onChange={v =>
                setContactInfo(prev => ({ ...prev, contactType: v }))
              }
              placeholder={'Select option'}
              showSearch
            />
          </div>
          <div className="col-span-12 md:col-span-6 space-y-2">
            <Label htmlFor="contact-details" className="block">
              Contact Details{' '}
            </Label>
            <Input
              id="contact-details"
              placeholder="Enter Value"
              value={contactInfo.contactDetails}
              onChange={e =>
                setContactInfo(prev => ({
                  ...prev,
                  contactDetails: e.target.value,
                }))
              }
            />
          </div>

          {/* added items list - show for both line-level and header-level */}
          <DataTableList<AddedCharge>
            title="Added"
            data={addedCharges}
            columns={[
              {
                header: 'Charge Category',
                key: 'chargeCategory',
                render: charge =>
                  chargeCategoryOptions.find(
                    opt => opt.value === charge.chargeCategory
                  )?.label || charge.chargeCategory,
              },
              {
                header: 'Charge Name',
                key: 'chargeName',
                render: charge =>
                  chargeNameOptions.find(opt => opt.value === charge.chargeName)
                    ?.label || charge.chargeName,
              },
              {
                header: 'Charge Amount',
                key: 'chargeAmount',
                render: charge => `$${charge.chargeAmount}`,
              },
              {
                header: 'Instruction Notes',
                key: 'note',
                render: charge => (
                  <span className="max-w-xs truncate block">{charge.note}</span>
                ),
              },
              {
                header: 'Priority',
                key: 'highPriority',
                render: charge => (
                  <div className="flex justify-center gap-2">
                    {charge.highPriority && (
                      <span className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded">
                        High
                      </span>
                    )}
                    {charge.internal && (
                      <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
                        Internal
                      </span>
                    )}
                    {!charge.highPriority && !charge.internal && (
                      <span className="text-gray-400">-</span>
                    )}
                  </div>
                ),
              },
            ]}
            emptyMessage="No charges added yet. Add a charge using the form above."
            onRemove={handleRemoveCharge}
            removeButtonText="Remove"
            showRemoveButton
          />
        </div>
      </Modal>
    </>
  );
};

export default ChargesModal;
