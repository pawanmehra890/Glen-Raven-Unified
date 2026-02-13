import { Controller, useFormContext } from 'react-hook-form';
import Select from '@/components/input/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import type { CreateBusinessFormData } from '@/schemas/create-business.schema';
import {
  preferredDistributionCenterOptions,
  salesPersonOptions,
  insideSalesRepresentativeOptions,
  marketSegmentOptions,
} from '@/constants/create-business-options';

const OtherInformation = () => {
  const {
    control,
    trigger,
    formState: { errors },
  } = useFormContext<CreateBusinessFormData>();

  return (
    <>
      <div className="space-y-6">
        <div className="space-y-2">
          <div className="text-zinc-800 text-sm font-semibold leading-5">
            International Information
          </div>
          <div className="space-y-2">
            <Controller
              name="exportCustomer"
              control={control}
              render={({ field }) => (
                <Label
                  htmlFor="exportCustomer"
                  className="flex items-center gap-2"
                >
                  <Checkbox
                    id="exportCustomer"
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                  Export Customer
                </Label>
              )}
            />
            <Controller
              name="naftRequired"
              control={control}
              render={({ field }) => (
                <Label
                  htmlFor="naftRequired"
                  className="flex items-center gap-2"
                >
                  <Checkbox
                    id="naftRequired"
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                  NAFT Required
                </Label>
              )}
            />
          </div>
        </div>

        <div className="space-y-2">
          <div className="text-zinc-800 text-sm font-semibold leading-5">
            Shipping Preferences
          </div>
          <Controller
            name="shippingPreference"
            control={control}
            render={({ field }) => (
              <RadioGroup
                value={field.value ?? ''}
                onValueChange={field.onChange}
                className="space-y-2"
              >
                <div className="flex items-center gap-3">
                  <RadioGroupItem
                    value="use-default-shipping-preferences"
                    id="use-default-shipping-preferences"
                  />
                  <Label htmlFor="use-default-shipping-preferences">
                    Use default shipping preferences
                  </Label>
                </div>
                <div className="flex items-center gap-3">
                  <RadioGroupItem
                    value="group-into-as-few-shipment-as-possible"
                    id="group-into-as-few-shipment-as-possible"
                  />
                  <Label htmlFor="group-into-as-few-shipment-as-possible">
                    Group into as few shipment as possible
                  </Label>
                </div>
                <div className="flex items-center gap-3">
                  <RadioGroupItem
                    value="ship-products-as-they-become-available"
                    id="ship-products-as-they-become-available"
                  />
                  <Label htmlFor="ship-products-as-they-become-available">
                    Ship products as they become available
                  </Label>
                </div>
              </RadioGroup>
            )}
          />
        </div>

        <div className="grid grid-cols-12 gap-4">
          <div className="col-span-12 lg:col-span-6 space-y-2">
            <Label htmlFor="preferredDistributionCenter" className="block">
              Preferred Distribution Center{' '}
              <span className="text-destructive-foreground">*</span>
            </Label>
            <Controller
              name="preferredDistributionCenter"
              control={control}
              render={({ field }) => (
                <Select
                  options={preferredDistributionCenterOptions}
                  value={field.value ?? ''}
                  onChange={v => {
                    field.onChange(v);
                    void trigger('preferredDistributionCenter');
                  }}
                  placeholder="Select option"
                  showSearch
                />
              )}
            />
            {errors.preferredDistributionCenter && (
              <p className="text-sm text-destructive-foreground">
                {errors.preferredDistributionCenter.message}
              </p>
            )}
          </div>
          <div className="col-span-12 lg:col-span-6 space-y-2">
            <Label htmlFor="salesPerson" className="block">
              Sales Person{' '}
              <span className="text-destructive-foreground">*</span>
            </Label>
            <Controller
              name="salesPerson"
              control={control}
              render={({ field }) => (
                <Select
                  options={salesPersonOptions}
                  value={field.value ?? ''}
                  onChange={v => {
                    field.onChange(v);
                    void trigger('salesPerson');
                  }}
                  placeholder="Select option"
                  showSearch
                />
              )}
            />
            {errors.salesPerson && (
              <p className="text-sm text-destructive-foreground">
                {errors.salesPerson.message}
              </p>
            )}
          </div>
          <div className="col-span-12 lg:col-span-6 space-y-2">
            <Label htmlFor="insideSalesRepresentative" className="block">
              Inside Sales Representative{' '}
              <span className="text-destructive-foreground">*</span>
            </Label>
            <Controller
              name="insideSalesRepresentative"
              control={control}
              render={({ field }) => (
                <Select
                  options={insideSalesRepresentativeOptions}
                  value={field.value ?? ''}
                  onChange={v => {
                    field.onChange(v);
                    void trigger('insideSalesRepresentative');
                  }}
                  placeholder="Select option"
                  showSearch
                />
              )}
            />
            {errors.insideSalesRepresentative && (
              <p className="text-sm text-destructive-foreground">
                {errors.insideSalesRepresentative.message}
              </p>
            )}
          </div>
          <div className="col-span-12 lg:col-span-6 space-y-2">
            <Label htmlFor="marketSegment" className="block">
              Market Segment{' '}
              <span className="text-destructive-foreground">*</span>
            </Label>
            <Controller
              name="marketSegment"
              control={control}
              render={({ field }) => (
                <Select
                  options={marketSegmentOptions}
                  value={field.value ?? ''}
                  onChange={v => {
                    field.onChange(v);
                    void trigger('marketSegment');
                  }}
                  placeholder="Select option"
                  showSearch
                />
              )}
            />
            {errors.marketSegment && (
              <p className="text-sm text-destructive-foreground">
                {errors.marketSegment.message}
              </p>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default OtherInformation;
