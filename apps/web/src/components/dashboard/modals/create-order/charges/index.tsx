import Modal from '@/components/dashboard/Modal';
import Select from '@/components/input/select';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useState, useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

interface ItemDetails {
  image?: string;
  name: string;
  sku: string;
}

interface ChargeFormData {
  chargeCategory: string;
  chargeName: string;
  chargeAmount: string;
  note: string;
  highPriority: boolean;
  internal: boolean;
}

interface AddedCharge extends ChargeFormData {
  id: string;
}

interface ContactInfo {
  contactType: string;
  contactDetails: string;
}

interface SelectOption {
  value: string;
  label: string;
}

interface IAddChargesModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  type: 'line-level' | 'header-level';
  itemDetails: ItemDetails;
  onApply: (charges: AddedCharge[], contactInfo: ContactInfo) => void;
  initialCharges?: AddedCharge[];
  chargeCategoryOptions?: SelectOption[];
  chargeNameOptions?: SelectOption[];
  contactTypeOptions?: SelectOption[];
}

// Validation schema
const chargeSchema = z.object({
  chargeCategory: z.string().min(1, 'Charge category is required'),
  chargeName: z.string().min(1, 'Charge name is required'),
  chargeAmount: z
    .string()
    .min(1, 'Charge amount is required')
    .regex(/^\d+(\.\d{1,2})?$/, 'Please enter a valid amount'),
  note: z.string().min(1, 'Note is required'),
  highPriority: z.boolean(),
  internal: z.boolean(),
});

// Default options for selects
const defaultChargeCategoryOptions: SelectOption[] = [
  { value: 'shipping', label: 'Shipping' },
  { value: 'handling', label: 'Handling' },
  { value: 'insurance', label: 'Insurance' },
  { value: 'tax', label: 'Tax' },
];

const defaultChargeNameOptions: SelectOption[] = [
  { value: 'express', label: 'Express Delivery' },
  { value: 'standard', label: 'Standard Delivery' },
  { value: 'overnight', label: 'Overnight Delivery' },
  { value: 'custom', label: 'Custom Charge' },
];

const defaultContactTypeOptions: SelectOption[] = [
  { value: 'email', label: 'Email' },
  { value: 'phone', label: 'Phone' },
  { value: 'sms', label: 'SMS' },
];

const AddChargesModal: React.FC<IAddChargesModalProps> = ({
  open,
  onClose,
  title = 'Add Charges',
  type,
  itemDetails,
  onApply,
  initialCharges = [],
  chargeCategoryOptions = defaultChargeCategoryOptions,
  chargeNameOptions = defaultChargeNameOptions,
  contactTypeOptions = defaultContactTypeOptions,
}) => {
  const [addedCharges, setAddedCharges] = useState<AddedCharge[]>(initialCharges);
  const [contactInfo, setContactInfo] = useState<ContactInfo>({
    contactType: '',
    contactDetails: '',
  });

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ChargeFormData>({
    resolver: zodResolver(chargeSchema),
    defaultValues: {
      chargeCategory: '',
      chargeName: '',
      chargeAmount: '',
      note: '',
      highPriority: false,
      internal: false,
    },
  });

  useEffect(() => {
    if (open) {
      setAddedCharges(initialCharges);
    }
  }, [open, initialCharges]);

  const handleClose = () => {
    reset();
    setAddedCharges([]);
    setContactInfo({ contactType: '', contactDetails: '' });
    onClose();
  };

  const handleApply = () => {
    onApply(addedCharges, contactInfo);
    handleClose();
  };

  const onAddCharge = (data: ChargeFormData) => {
    const newCharge: AddedCharge = {
      ...data,
      id: Date.now().toString(),
    };
    setAddedCharges(prev => [...prev, newCharge]);
    reset({
      chargeCategory: '',
      chargeName: '',
      chargeAmount: '',
      note: '',
      highPriority: false,
      internal: false,
    });
  };

  const handleRemoveCharge = (id: string) => {
    setAddedCharges(prev => prev.filter(charge => charge.id !== id));
  };

  return (
    <Modal
      open={open}
      onClose={handleClose}
      onCancel={handleClose}
      title={title}
      showFooter
      confirmText="Apply"
      cancelText="Cancel"
      onConfirm={handleApply}
    >
        <div className="space-y-6">
          <form
            className="grid grid-cols-12 gap-4"
            onSubmit={handleSubmit(onAddCharge)}
          >
            {/* item details */}
            <div className="col-span-12">
              <div className="px-4 py-4 bg-gray-50 rounded-md border border-gray-200 flex flex-col gap-2.5">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    {itemDetails.image && (
                      <img
                        className="w-20 h-11 rounded-md object-cover"
                        src={itemDetails.image}
                        alt={itemDetails.name}
                      />
                    )}
                    <div className="text-gray-700 text-sm font-medium">
                      {itemDetails.name}
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-gray-500 text-sm font-normal leading-6">
                      {itemDetails.sku}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-span-12 md:col-span-6 lg:col-span-4 space-y-2">
              <Label htmlFor="charge-category" className="block">
                Charge Category{' '}
                <span className="text-destructive-foreground">*</span>
              </Label>
              <Controller
                name="chargeCategory"
                control={control}
                render={({ field }) => (
                  <Select
                    options={chargeCategoryOptions}
                    value={field.value}
                    onChange={v => field.onChange(v)}
                    placeholder={'Select option'}
                    showSearch
                  />
                )}
              />
              {errors.chargeCategory && (
                <p className="text-destructive-foreground text-xs mt-1">
                  {errors.chargeCategory.message}
                </p>
              )}
            </div>

            <div className="col-span-12 md:col-span-6 lg:col-span-4 space-y-2">
              <Label htmlFor="charge-name" className="block">
                Charge Name{' '}
                <span className="text-destructive-foreground">*</span>
              </Label>
              <Controller
                name="chargeName"
                control={control}
                render={({ field }) => (
                  <Select
                    options={chargeNameOptions}
                    value={field.value}
                    onChange={v => field.onChange(v)}
                    placeholder={'Select option'}
                    showSearch
                  />
                )}
              />
              {errors.chargeName && (
                <p className="text-destructive-foreground text-xs mt-1">
                  {errors.chargeName.message}
                </p>
              )}
            </div>

            <div className="col-span-12 md:col-span-6 lg:col-span-4 space-y-2">
              <Label htmlFor="charge-amount" className="block">
                Charge Amount{' '}
                <span className="text-destructive-foreground">*</span>
              </Label>
              <Controller
                name="chargeAmount"
                control={control}
                render={({ field }) => (
                  <Input
                    id="charge-amount"
                    placeholder="Enter Value"
                    {...field}
                  />
                )}
              />
              {errors.chargeAmount && (
                <p className="text-destructive-foreground text-xs mt-1">
                  {errors.chargeAmount.message}
                </p>
              )}
            </div>

            <div className="col-span-12 space-y-2">
              <div className="text-Neutral-Foreground-1-Rest text-sm font-semibold leading-5">
                Add Note
              </div>
              <div className="text-Neutral-Foreground-1-Rest text-sm font-semibold leading-5">
                Note
                <span className="text-destructive-foreground">*</span>
              </div>
              <Controller
                name="note"
                control={control}
                render={({ field }) => (
                  <Textarea
                    placeholder="Type instructions here..."
                    {...field}
                  />
                )}
              />
              {errors.note && (
                <p className="text-destructive-foreground text-xs mt-1">
                  {errors.note.message}
                </p>
              )}
            </div>

            <div className="col-span-12 space-y-2">
              <div className="flex items-center gap-5">
                <div className="flex items-center gap-2">
                  <Controller
                    name="highPriority"
                    control={control}
                    render={({ field }) => (
                      <Checkbox
                        id="high-priority"
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    )}
                  />
                  <Label htmlFor="high-priority" className="block">
                    High Priority
                  </Label>
                </div>
                <div className="flex items-center gap-2">
                  <Controller
                    name="internal"
                    control={control}
                    render={({ field }) => (
                      <Checkbox
                        id="internal"
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    )}
                  />
                  <Label htmlFor="internal" className="block">
                    Internal
                  </Label>
                </div>
              </div>
            </div>

            <div className="col-span-12 space-y-2 text-end">
              <Button type="submit" variant={'outline'}>
                Add Charges
              </Button>
            </div>
          </form>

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

            {/* added items list */}
            {type === 'line-level' && (
            <div className="col-span-12 space-y-2">
              <div className="p-4 bg-gray-50 rounded-md flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <div className="text-Neutral-Foreground-1-Rest text-sm font-semibold leading-5">
                    Added ({addedCharges.length})
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-200">
                    <thead>
                      <tr className="border-b border-gray-300">
                        <th className="pb-2 text-center text-gray-500 text-xs font-bold">
                          Charge Category
                        </th>
                        <th className="pb-2 text-center text-gray-500 text-xs font-bold">
                          Charge Name
                        </th>
                        <th className="pb-2 text-center text-gray-500 text-xs font-bold">
                          Charge Amount
                        </th>
                        <th className="pb-2 text-center text-gray-500 text-xs font-bold">
                          Instruction Notes
                        </th>
                        <th className="pb-2 text-center text-gray-500 text-xs font-bold">
                          Priority
                        </th>
                        <th className="pb-2 text-center text-gray-500 text-xs font-bold">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {addedCharges.length === 0 ? (
                        <tr className="border-b border-gray-100">
                          <td
                            colSpan={6}
                            className="py-4 text-center text-gray-500 text-sm"
                          >
                            No charges added yet. Add a charge using the form
                            above.
                          </td>
                        </tr>
                      ) : (
                        addedCharges.map(charge => (
                          <tr
                            key={charge.id}
                            className="border-b border-gray-100"
                          >
                            <td className="py-2 px-2 text-center text-gray-600 text-sm font-normal">
                              {chargeCategoryOptions.find(
                                opt => opt.value === charge.chargeCategory
                              )?.label || charge.chargeCategory}
                            </td>
                            <td className="py-2 px-2 text-center text-gray-600 text-sm font-normal">
                              {chargeNameOptions.find(
                                opt => opt.value === charge.chargeName
                              )?.label || charge.chargeName}
                            </td>
                            <td className="py-2 px-2 text-center text-gray-600 text-sm font-normal">
                              ${charge.chargeAmount}
                            </td>
                            <td className="py-2 px-2 text-center text-gray-600 text-sm font-normal max-w-xs truncate">
                              {charge.note}
                            </td>
                            <td className="py-2 px-2 text-center text-gray-600 text-sm font-normal">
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
                            </td>
                            <td className="py-2 px-2 text-center">
                              <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                onClick={() => handleRemoveCharge(charge.id)}
                                className="text-red-600 hover:text-red-700"
                              >
                                Remove
                              </Button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
            )}
          </div>
        </div>
      </Modal>
  );
};

export default AddChargesModal;
