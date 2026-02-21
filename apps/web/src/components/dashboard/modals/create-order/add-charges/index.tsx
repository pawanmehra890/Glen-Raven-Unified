import Modal from '@/components/dashboard/Modal';
import Select from '@/components/input/select';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import DataTableList from '@/components/dashboard/table/data-table-list';
import { useState, useEffect, useRef } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { formatCurrency } from '@glen-raven/shared';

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
  itemDetails?: ItemDetails;
  onApply: (
    charges: AddedCharge[],
    contactInfo: ContactInfo
  ) => void | Promise<void>;
  initialCharges?: AddedCharge[];
  chargeCategoryOptions?: SelectOption[];
  chargeNameOptions?: SelectOption[];
  contactTypeOptions?: SelectOption[];
  onChargeCategoryChange?: (category: string) => void;
  isChargeNameDisabled?: boolean;
  isLoadingContactTypes?: boolean;
  isLoadingChargeCategories?: boolean;
  isLoadingChargeNames?: boolean;
  onChargeAdded?: (charge: AddedCharge) => void;
  onChargeRemoved?: (chargeId: string) => void;
  initialContactInfo?: ContactInfo;
  onContactInfoChange?: (contactInfo: ContactInfo) => void;
  isApplying?: boolean;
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

const AddChargesModal: React.FC<IAddChargesModalProps> = ({
  open,
  onClose,
  title = 'Add Charges',
  type,
  itemDetails,
  onApply,
  initialCharges = [],
  chargeCategoryOptions = [],
  chargeNameOptions = [],
  contactTypeOptions = [],
  onChargeCategoryChange,
  isChargeNameDisabled = false,
  isLoadingContactTypes = false,
  isLoadingChargeCategories = false,
  isLoadingChargeNames = false,
  onChargeAdded,
  onChargeRemoved,
  initialContactInfo = { contactType: '', contactDetails: '' },
  onContactInfoChange,
  isApplying = false,
}) => {
  const [contactInfo, setContactInfo] =
    useState<ContactInfo>(initialContactInfo);
  const [editingChargeId, setEditingChargeId] = useState<string | null>(null);
  const [editingCharge, setEditingCharge] = useState<AddedCharge | null>(null);
  const prevOpenRef = useRef(open);
  const hasPopulatedHeaderChargesRef = useRef(false);

  const {
    control,
    handleSubmit,
    reset,
    getValues,
    watch,
    formState: { errors },
  } = useForm<ChargeFormData>({
    resolver: zodResolver(chargeSchema),
    defaultValues: {
      chargeCategory: '',
      chargeName: '',
      chargeAmount: '',
      note: '',
      highPriority: true,
      internal: true,
    },
  });

  const watchedChargeCategory = watch('chargeCategory');
  const watchedChargeName = watch('chargeName');

  // Sync local state with zustand when modal first opens
  useEffect(() => {
    const wasOpen = prevOpenRef.current;
    prevOpenRef.current = open;

    if (open && !wasOpen) {
      setContactInfo(initialContactInfo);
      setEditingChargeId(null);
      setEditingCharge(null);
      hasPopulatedHeaderChargesRef.current = false;
    }

    if (!open) {
      hasPopulatedHeaderChargesRef.current = false;
    }

    // For header-level, populate form with the single charge when we have data
    // (run on open transition or when initialCharges becomes available after open)
    if (
      open &&
      type === 'header-level' &&
      initialCharges.length > 0 &&
      !hasPopulatedHeaderChargesRef.current
    ) {
      const charge = initialCharges[0];
      setContactInfo(initialContactInfo);
      reset({
        chargeCategory: charge.chargeCategory ?? '',
        chargeName: charge.chargeName ?? '',
        chargeAmount: charge.chargeAmount ?? '',
        note: charge.note ?? '',
        highPriority: charge.highPriority ?? true,
        internal: charge.internal ?? true,
      });
      hasPopulatedHeaderChargesRef.current = true;
    }
  }, [open, initialContactInfo, type, initialCharges, reset]);

  const handleClose = () => {
    reset();
    setContactInfo(initialContactInfo);
    setEditingChargeId(null);
    setEditingCharge(null);
    onClose();
  };

  const onAddCharge = (data: ChargeFormData) => {
    if (editingChargeId) {
      // Update existing charge
      const updatedCharge: AddedCharge = {
        ...data,
        id: editingChargeId,
      };
      onChargeAdded?.(updatedCharge);
      setEditingChargeId(null);
      setEditingCharge(null);
    } else {
      // Add new charge
      const newCharge: AddedCharge = {
        ...data,
        id: Date.now().toString(),
      };
      onChargeAdded?.(newCharge);
    }
    reset({
      chargeCategory: '',
      chargeName: '',
      chargeAmount: '',
      note: '',
      highPriority: false,
      internal: false,
    });
  };

  const handleApply = async () => {
    // For header-level: validate and save the single charge from form
    if (type === 'header-level') {
      let formIsValid = false;
      let validatedData: ChargeFormData | undefined;

      await handleSubmit(
        async data => {
          formIsValid = true;
          validatedData = data;
        },
        errors => {
          // Validation failed, errors will be shown in the form
          console.log('Form validation errors:', errors);
        }
      )();

      // If validation failed, don't proceed
      if (!formIsValid || !validatedData) {
        return;
      }

      // For header-level, save as a single charge
      const charge: AddedCharge = {
        ...(validatedData as ChargeFormData),
        id: initialCharges[0]?.id || Date.now().toString(),
      };

      onContactInfoChange?.(contactInfo);
      await onApply([charge], contactInfo);
      return;
    }

    // For line-level: existing behavior
    const formValues = getValues();
    const hasFormValues =
      formValues.chargeCategory ||
      formValues.chargeName ||
      formValues.chargeAmount ||
      formValues.note;

    // If form has values, validate and add the charge first
    if (hasFormValues) {
      // Trigger validation to show errors
      let formIsValid = false;
      let validatedData: ChargeFormData | undefined;

      await handleSubmit(
        async data => {
          formIsValid = true;
          validatedData = data;
        },
        errors => {
          // Validation failed, errors will be shown in the form
          console.log('Form validation errors:', errors);
        }
      )();

      // If validation failed, don't proceed
      if (!formIsValid || !validatedData) {
        return;
      }

      // Add the charge to the list
      const newCharge: AddedCharge = {
        ...(validatedData as ChargeFormData),
        id: Date.now().toString(),
      };

      // Update parent with the new charge
      onChargeAdded?.(newCharge);

      // Reset form
      reset({
        chargeCategory: '',
        chargeName: '',
        chargeAmount: '',
        note: '',
        highPriority: false,
        internal: false,
      });

      // Apply with all charges including the new one
      onContactInfoChange?.(contactInfo);
      await onApply([...initialCharges, newCharge], contactInfo);
      return;
    }

    // No form values - check if there are charges added
    if (initialCharges.length === 0) {
      // No charges at all - trigger validation to show errors
      await handleSubmit(() => {})();
      return;
    }

    // Has charges and no form values - proceed with apply
    onContactInfoChange?.(contactInfo);
    await onApply(initialCharges, contactInfo);
  };

  const handleRemoveCharge = (id: string) => {
    onChargeRemoved?.(id);
  };

  const handleEditCharge = (charge: AddedCharge) => {
    // Store the original charge for potential cancellation
    setEditingCharge(charge);

    // Remove the charge from the list
    onChargeRemoved?.(charge.id);

    // Set editing mode
    setEditingChargeId(charge.id);

    // Populate the form with the charge data
    reset({
      chargeCategory: charge.chargeCategory,
      chargeName: charge.chargeName,
      chargeAmount: charge.chargeAmount,
      note: charge.note,
      highPriority: charge.highPriority,
      internal: charge.internal,
    });
  };

  const handleCancelEdit = () => {
    // Restore the original charge back to the list
    if (editingCharge) {
      onChargeAdded?.(editingCharge);
    }

    // Clear editing mode
    setEditingChargeId(null);
    setEditingCharge(null);

    // Reset form to empty
    reset({
      chargeCategory: '',
      chargeName: '',
      chargeAmount: '',
      note: '',
      highPriority: false,
      internal: false,
    });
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
      confirmLoading={isApplying}
      confirmDisabled={isApplying}
    >
      <div className="space-y-6">
        <form
          className="grid grid-cols-12 gap-4"
          onSubmit={handleSubmit(onAddCharge)}
        >
          {/* item details */}
          {type === 'line-level' && itemDetails && (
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
          )}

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
                  onChange={v => {
                    field.onChange(v);
                    onChargeCategoryChange?.(v);
                  }}
                  placeholder={
                    isLoadingChargeCategories ? 'Loading...' : 'Select option'
                  }
                  showSearch
                  disabled={isLoadingChargeCategories}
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
              Charge Name <span className="text-destructive-foreground">*</span>
            </Label>
            <Controller
              name="chargeName"
              control={control}
              render={({ field }) => (
                <Select
                  options={chargeNameOptions}
                  value={field.value}
                  onChange={v => field.onChange(v)}
                  placeholder={
                    isLoadingChargeNames
                      ? 'Loading...'
                      : isChargeNameDisabled
                        ? 'Select category first'
                        : 'Select option'
                  }
                  showSearch
                  disabled={isChargeNameDisabled || isLoadingChargeNames}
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
                  disabled={
                    !watchedChargeCategory ||
                    !watchedChargeName ||
                    isLoadingChargeCategories ||
                    isLoadingChargeNames
                  }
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
            <p className="text-zinc-700 text-sm font-semibold leading-5">
              Note
              <span className="text-destructive-foreground">*</span>
            </p>
            <Controller
              name="note"
              control={control}
              render={({ field }) => (
                <Textarea
                  placeholder="Type instructions here..."
                  {...field}
                  disabled={
                    !watchedChargeCategory ||
                    !watchedChargeName ||
                    isLoadingChargeCategories ||
                    isLoadingChargeNames
                  }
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

          {type === 'line-level' && (
            <div className="col-span-12 space-y-2 text-end">
              <div className="flex gap-2 justify-end">
                {editingChargeId && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleCancelEdit}
                  >
                    Cancel
                  </Button>
                )}
                <Button type="submit" variant={'outline'}>
                  {editingChargeId ? 'Update Charge' : 'Add Charge'}
                </Button>
              </div>
            </div>
          )}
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
              placeholder={
                isLoadingContactTypes ? 'Loading...' : 'Select option'
              }
              showSearch
              disabled={isLoadingContactTypes}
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
              disabled={!contactInfo.contactType || isLoadingContactTypes}
            />
          </div>

          {/* added items list - show only for line-level */}
          {type === 'line-level' && (
            <DataTableList<AddedCharge>
              title="Added"
              data={initialCharges}
              columns={[
                {
                  header: 'Charge Category',
                  key: 'chargeCategory',
                  headerClassName: 'text-left',
                  cellClassName: 'text-left',
                  width: 'flex-1',
                  render: charge =>
                    chargeCategoryOptions.find(
                      opt => opt.value === charge.chargeCategory
                    )?.label || charge.chargeCategory,
                },
                {
                  header: 'Charge Name',
                  key: 'chargeName',
                  headerClassName: 'text-left',
                  cellClassName: 'text-left',
                  width: 'flex-1',
                  render: charge =>
                    chargeNameOptions.find(
                      opt => opt.value === charge.chargeName
                    )?.label || charge.chargeName,
                },
                {
                  header: 'Charge Amount',
                  key: 'chargeAmount',
                  headerClassName: 'text-left',
                  cellClassName: 'text-left',
                  width: 'flex-1',
                  render: charge => formatCurrency(Number(charge.chargeAmount)),
                },
                {
                  header: 'Instruction Notes',
                  key: 'note',
                  render: charge => (
                    <span className="max-w-xs truncate block">
                      {charge.note}
                    </span>
                  ),
                },
                {
                  header: 'Priority',
                  key: 'highPriority',
                  headerClassName: 'text-center',
                  cellClassName: 'text-center',
                  width: 'flex-1',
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
              actionsColumnWidth="w-none flex-none"
              emptyMessage="No charges added yet. Add a charge using the form above."
              onRemove={(id: string | number) =>
                handleRemoveCharge(id as string)
              }
              removeButtonText="Remove"
              showRemoveButton
              onEdit={handleEditCharge}
              showEditButton
            />
          )}
        </div>
      </div>
    </Modal>
  );
};

export default AddChargesModal;
