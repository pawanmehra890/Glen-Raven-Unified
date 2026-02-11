import Modal from '@/components/dashboard/Modal';
import Select from '@/components/input/select';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import DataTableList from '@/components/dashboard/table/data-table-list';
import { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

interface CarrierFormData {
  carrier: string;
  freightTerms: string;
  carrierAmount: string;
  saturdayDelivery: boolean;
}

interface AddedCarrier extends CarrierFormData {
  id: string;
}

interface SelectOption {
  value: string;
  label: string;
}

interface ISelectLevelOfServiceModalProps {
  onClose: () => void;
  onApply?: (carriers: AddedCarrier[]) => void;
  initialCarriers?: AddedCarrier[];
  carrierOptions?: SelectOption[];
  freightTermsOptions?: SelectOption[];
}

// Validation schema
const carrierSchema = z.object({
  carrier: z.string().min(1, 'Carrier is required'),
  freightTerms: z.string().min(1, 'Freight terms is required'),
  carrierAmount: z
    .string()
    .min(1, 'Carrier amount is required')
    .regex(/^\d+(\.\d{1,2})?$/, 'Please enter a valid amount'),
  saturdayDelivery: z.boolean(),
});

// Default options for selects
const defaultCarrierOptions: SelectOption[] = [
  { value: 'ups', label: 'UPS' },
  { value: 'fedex', label: 'FedEx' },
  { value: 'usps', label: 'USPS' },
  { value: 'dhl', label: 'DHL' },
];

const defaultFreightTermsOptions: SelectOption[] = [
  { value: 'prepaid', label: 'Prepaid' },
  { value: 'collect', label: 'Collect' },
  { value: 'third-party', label: 'Third Party' },
];

const SelectLevelOfServiceModal: React.FC<ISelectLevelOfServiceModalProps> = ({
  onClose,
  onApply,
  initialCarriers = [],
  carrierOptions = defaultCarrierOptions,
  freightTermsOptions = defaultFreightTermsOptions,
}) => {
  const [open, setOpen] = useState<boolean>(false);

  const [addedCarriers, setAddedCarriers] =
    useState<AddedCarrier[]>(initialCarriers);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CarrierFormData>({
    resolver: zodResolver(carrierSchema),
    defaultValues: {
      carrier: '',
      freightTerms: '',
      carrierAmount: '',
      saturdayDelivery: false,
    },
  });

  const handleClose = () => {
    reset();
    setAddedCarriers([]);
    onClose();
    // setOpen(false);
  };

  const handleApply = () => {
    if (onApply) {
      onApply(addedCarriers);
    }
    handleClose();
  };

  const onAddCarrier = (data: CarrierFormData) => {
    const newCarrier: AddedCarrier = {
      ...data,
      id: Date.now().toString(),
    };
    setAddedCarriers(prev => [...prev, newCarrier]);
    reset({
      carrier: '',
      freightTerms: '',
      carrierAmount: '',
      saturdayDelivery: false,
    });
  };

  const handleRemoveCarrier = (id: string) => {
    setAddedCarriers(prev => prev.filter(carrier => carrier.id !== id));
  };

  return (
    <>
      <Button variant={'tertiary'} onClick={() => setOpen(true)}>
        Open Select Level of Service Modal
      </Button>
      <Modal
        open={open}
        onClose={handleClose}
        onCancel={handleClose}
        title={'Select Level of Service'}
        showFooter
        confirmText="Apply"
        cancelText="Back"
        onConfirm={handleApply}
      >
        <div className="space-y-6">
          <form
            className="grid grid-cols-12 gap-4"
            onSubmit={handleSubmit(onAddCarrier)}
          >
            <div className="col-span-12 md:col-span-6 lg:col-span-4 space-y-2">
              <Label htmlFor="carrier" className="block">
                Carrier <span className="text-destructive-foreground">*</span>
              </Label>
              <Controller
                name="carrier"
                control={control}
                render={({ field }) => (
                  <Select
                    options={carrierOptions}
                    value={field.value}
                    onChange={v => field.onChange(v)}
                    placeholder={'Select option'}
                    showSearch
                  />
                )}
              />
              {errors.carrier && (
                <p className="text-destructive-foreground text-xs mt-1">
                  {errors.carrier.message}
                </p>
              )}
            </div>

            <div className="col-span-12 md:col-span-6 lg:col-span-4 space-y-2">
              <Label htmlFor="freight-terms" className="block">
                Freight Terms{' '}
                <span className="text-destructive-foreground">*</span>
              </Label>
              <Controller
                name="freightTerms"
                control={control}
                render={({ field }) => (
                  <Select
                    options={freightTermsOptions}
                    value={field.value}
                    onChange={v => field.onChange(v)}
                    placeholder={'Select option'}
                    showSearch
                  />
                )}
              />
              {errors.freightTerms && (
                <p className="text-destructive-foreground text-xs mt-1">
                  {errors.freightTerms.message}
                </p>
              )}
            </div>

            <div className="col-span-12 md:col-span-6 lg:col-span-4 space-y-2">
              <Label htmlFor="carrier-amount" className="block">
                Carrier Amount{' '}
                <span className="text-destructive-foreground">*</span>
              </Label>
              <Controller
                name="carrierAmount"
                control={control}
                render={({ field }) => (
                  <Input
                    id="carrier-amount"
                    placeholder="Enter Value"
                    {...field}
                  />
                )}
              />
              {errors.carrierAmount && (
                <p className="text-destructive-foreground text-xs mt-1">
                  {errors.carrierAmount.message}
                </p>
              )}
            </div>

            <div className="col-span-12 space-y-2">
              <div className="flex items-center gap-5">
                <div className="flex items-center gap-2">
                  <Controller
                    name="saturdayDelivery"
                    control={control}
                    render={({ field }) => (
                      <Checkbox
                        id="saturday-delivery"
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    )}
                  />
                  <Label htmlFor="saturday-delivery" className="block">
                    Saturday Delivery
                  </Label>
                </div>
              </div>
            </div>

            <div className="col-span-12 space-y-2 text-end">
              <Button type="submit" variant={'outline'}>
                Get Carrier Services
              </Button>
            </div>
          </form>

          <div className="grid grid-cols-12 gap-4">
            {/* added items list */}
            <DataTableList<AddedCarrier>
              title="Added"
              data={addedCarriers}
              columns={[
                {
                  header: 'Carrier',
                  key: 'carrier',
                  width: 'flex-1',
                  headerClassName: 'text-left',
                  cellClassName: 'text-left',
                  render: carrier =>
                    carrierOptions.find(opt => opt.value === carrier.carrier)
                      ?.label || carrier.carrier,
                },
                {
                  header: 'Carrier Service',
                  key: 'freightTerms',
                  headerClassName: 'text-left',
                  cellClassName: 'text-left',
                  width: 'flex-1',
                  render: carrier =>
                    freightTermsOptions.find(
                      opt => opt.value === carrier.freightTerms
                    )?.label || carrier.freightTerms,
                },
                {
                  header: 'Shipping Charges',
                  key: 'carrierAmount',
                  width: 'flex-1',
                  headerClassName: 'text-center',
                  cellClassName: 'text-center',
                  render: carrier => `$${carrier.carrierAmount}`,
                },
              ]}
              emptyMessage="No carriers added yet. Add a carrier using the form above."
              onRemove={(id: string | number) =>
                handleRemoveCarrier(id as string)
              }
              removeButtonText="Remove"
              showRemoveButton
            />
          </div>
        </div>
      </Modal>
    </>
  );
};

export default SelectLevelOfServiceModal;
