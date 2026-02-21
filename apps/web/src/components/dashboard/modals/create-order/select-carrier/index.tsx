import Modal from '@/components/dashboard/Modal';
import Select from '@/components/input/select';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import DataTableList from '@/components/dashboard/table/data-table-list';
import { useEffect, useMemo, useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  useChangeOrder,
  useCarrierServiceList,
  useFreightTermsList,
} from '@glen-raven/shared/hooks/orders';
import {
  buildChangeOrderCarrierPayload,
  type CarrierSelectionInput,
} from '@glen-raven/shared/utils';
import { mockOrderHeaderKey } from '@glen-raven/shared/mocks';
import { useAuthStore } from '@glen-raven/shared';

interface CarrierFormData {
  carrier: string;
  freightTerms: string;
  carrierAmount: string;
  saturdayDelivery: boolean;
}

interface AddedCarrier extends CarrierFormData {
  id: string;
}

interface DeliveryInfo {
  deliveryCharges: string;
  deliveryInstructions: string;
}

interface ISelectCarrierModalProps {
  open: boolean;
  onClose: () => void;
  onApply?: (carriers: AddedCarrier[], deliveryInfo: DeliveryInfo) => void;
  initialCarriers?: AddedCarrier[];
  /** When provided, Confirm will call GRBFFChangeOrder; otherwise mock key is used for demo */
  orderHeaderKey?: string;
  /** Called after Confirm/Apply succeeds (before onClose). Use to e.g. show "Added" on the task. */
  onSaveSuccess?: () => void;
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

const SelectCarrierModal: React.FC<ISelectCarrierModalProps> = ({
  open,
  onClose,
  onApply,
  initialCarriers = [],
  orderHeaderKey = mockOrderHeaderKey,
  onSaveSuccess,
}) => {
  const { loginId, userToken } = useAuthStore.getState();

  const [addedCarriers, setAddedCarriers] =
    useState<AddedCarrier[]>(initialCarriers);
  const [deliveryInfo, setDeliveryInfo] = useState<DeliveryInfo>({
    deliveryCharges: '',
    deliveryInstructions: '',
  });

  const { mutateAsync: changeOrderMutateAsync } = useChangeOrder('header');

  const {
    mutate: fetchCarrierServices,
    data: carrierServiceData,
    isSubmitting: isLoadingCarrierServices,
  } = useCarrierServiceList();

  const {
    mutate: fetchFreightTerms,
    data: freightTermsData,
    isSubmitting: isLoadingFreightTerms,
  } = useFreightTermsList();

  const carrierOptions = useMemo(() => {
    const list =
      carrierServiceData?.API?.Output?.CarrierServiceList?.CarrierService ?? [];

    return list.map(item => ({
      value: item.CarrierServiceKey,
      label: item.SCACAndServiceDesc,
    }));
  }, [carrierServiceData]);

  const freightTermsOptions = useMemo(() => {
    const list =
      freightTermsData?.API?.Output?.FreightTermsList?.FreightTerms ?? [];

    return list.map(item => ({
      value: item.FreightTermsKey,
      label: item.Description,
    }));
  }, [freightTermsData]);

  // 1) Fetch carrier services when modal opens (like charge categories in AddLineLevelChargesModal)
  useEffect(() => {
    if (open) {
      fetchCarrierServices({
        DisplayLocalizedFieldInLocale: 'en_US_EST',
        IgnoreOrdering: 'Y',
        MaximumRecords: '5000',
        OrderBy: {
          Attribute: { Name: 'CarrierServiceDesc' },
        },
        loginid: loginId!,
        token: userToken!,
      });
    }
  }, [open]);

  const {
    control,
    handleSubmit,
    reset,
    setValue,
    watch,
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

  const watchedCarrier = watch('carrier');

  // 2) Fetch freight terms only after a carrier is selected (like charge names after category in AddLineLevelChargesModal)
  useEffect(() => {
    if (open && watchedCarrier) {
      fetchFreightTerms({
        EnterpriseCode: 'DEFAULT',
        MaximumRecords: '5000',
        loginid: loginId!,
        token: userToken!,
      });
    }
  }, [open, watchedCarrier]);

  // Clear freight terms when carrier selection changes
  useEffect(() => {
    setValue('freightTerms', '');
  }, [watchedCarrier, setValue]);

  const handleClose = () => {
    reset();
    setAddedCarriers([]);
    setDeliveryInfo({ deliveryCharges: '', deliveryInstructions: '' });
    onClose();
    // setOpen(false);
  };

  const handleApply = async () => {
    // 1) Persist to store via callback (same pattern as AddLineLevelChargesModal: onSave first)
    onApply?.(addedCarriers, deliveryInfo);

    // const payload = buildChangeOrderCarrierPayload({
    //   orderHeaderKey,
    //   carrier: {},
    //   loginid: loginId!,
    //   token: userToken!,
    // });
    // await changeOrderMutateAsync(payload);

    // 3) Notify success then close (same order as AddLineLevelChargesModal)
    onSaveSuccess?.();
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

  const handleRemoveCarrier = (id: string | number) => {
    setAddedCarriers(prev => prev.filter(carrier => carrier.id !== id));
  };

  return (
    <>
      {/* onClick={() => setOpen(true)} */}
      {/* <Button variant={'tertiary'} >
        Open Select Carrier Modal
      </Button> */}
      <Modal
        open={open}
        onClose={handleClose}
        onCancel={handleClose}
        title={'Select Carrier'}
        showFooter
        confirmText="Confirm"
        cancelText="Cancel"
        onConfirm={handleApply}
      >
        <div className="space-y-6">
          <form
            className="grid grid-cols-12 gap-4"
            onSubmit={handleSubmit(onAddCarrier)}
          >
            <div className="col-span-12 md:col-span-6 space-y-2">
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
                    placeholder={
                      isLoadingCarrierServices ? 'Loading...' : 'Select option'
                    }
                    showSearch
                    disabled={isLoadingCarrierServices}
                  />
                )}
              />
              {errors.carrier && (
                <p className="text-destructive-foreground text-xs mt-1">
                  {errors.carrier.message}
                </p>
              )}
            </div>

            <div className="col-span-12 md:col-span-6 space-y-2">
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
                    placeholder={
                      isLoadingFreightTerms
                        ? 'Loading...'
                        : !watchedCarrier
                          ? 'Select carrier first'
                          : 'Select option'
                    }
                    showSearch
                    disabled={!watchedCarrier || isLoadingFreightTerms}
                  />
                )}
              />
              {errors.freightTerms && (
                <p className="text-destructive-foreground text-xs mt-1">
                  {errors.freightTerms.message}
                </p>
              )}
            </div>

            <div className="col-span-12 space-y-2">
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
            <div className="col-span-12 space-y-2">
              <Label htmlFor="delivery-charges" className="block">
                Delivery Charges{' '}
              </Label>
              <Input
                id="delivery-charges"
                placeholder="Enter Value"
                value={deliveryInfo.deliveryCharges}
                onChange={e =>
                  setDeliveryInfo(prev => ({
                    ...prev,
                    deliveryCharges: e.target.value,
                  }))
                }
              />
            </div>
            <div className="col-span-12 space-y-2">
              <Label htmlFor="delivery-instructions" className="block">
                Delivery Instructions (Optional)
              </Label>
              <Textarea
                id="delivery-instructions"
                placeholder="Type instructions here..."
                value={deliveryInfo.deliveryInstructions}
                onChange={e =>
                  setDeliveryInfo(prev => ({
                    ...prev,
                    deliveryInstructions: e.target.value,
                  }))
                }
              />
            </div>

            {/* added items list */}
            <DataTableList<AddedCarrier>
              title="Added"
              data={addedCarriers}
              columns={[
                {
                  header: 'Carrier',
                  key: 'carrier',
                  render: carrier =>
                    carrierOptions.find(opt => opt.value === carrier.carrier)
                      ?.label || carrier.carrier,
                },
                {
                  header: 'Carrier Service',
                  key: 'freightTerms',
                  render: carrier =>
                    freightTermsOptions.find(
                      opt => opt.value === carrier.freightTerms
                    )?.label || carrier.freightTerms,
                },
                {
                  header: 'Shipping Charges',
                  key: 'carrierAmount',
                  render: carrier => `$${carrier.carrierAmount}`,
                },
              ]}
              emptyMessage="No carriers added yet. Add a carrier using the form above."
              onRemove={handleRemoveCarrier}
              removeButtonText="Remove"
              showRemoveButton
            />
          </div>
        </div>
      </Modal>
    </>
  );
};

export default SelectCarrierModal;
