import { Controller, useFormContext } from 'react-hook-form';
import Select from '@/components/input/select';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import type { CreateBusinessFormData } from '@/schemas/create-business.schema';
import {
  defaultCarrierOptions,
  freightTermsOptions,
  defaultCarrierServiceOptions,
  carrierOptions,
  carrierAmountOptions,
  defaultCurrencyOptions,
} from '@/constants/create-business-options';

const CarrierAndPaymentInformation = () => {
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
            Carrier Preferences
          </div>
          <div className="grid grid-cols-12 gap-4">
            <div className="col-span-12 md:col-span-6 lg:col-span-4 space-y-2">
              <Label htmlFor="defaultCarrier" className="block">
                Default Carrier{' '}
                <span className="text-destructive-foreground">*</span>
              </Label>
              <Controller
                name="defaultCarrier"
                control={control}
                render={({ field }) => (
                  <Select
                    options={defaultCarrierOptions}
                    value={field.value ?? ''}
                    onChange={v => {
                      field.onChange(v);
                      void trigger('defaultCarrier');
                    }}
                    placeholder="Select option"
                    showSearch
                  />
                )}
              />
              {errors.defaultCarrier && (
                <p className="text-sm text-destructive-foreground">
                  {errors.defaultCarrier.message}
                </p>
              )}
            </div>
            <div className="col-span-12 md:col-span-6 lg:col-span-4 space-y-2">
              <Label htmlFor="freightTerms" className="block">
                Freight Terms{' '}
                <span className="text-destructive-foreground">*</span>
              </Label>
              <Controller
                name="freightTerms"
                control={control}
                render={({ field }) => (
                  <Select
                    options={freightTermsOptions}
                    value={field.value ?? ''}
                    onChange={v => {
                      field.onChange(v);
                      void trigger('freightTerms');
                    }}
                    placeholder="Select option"
                    showSearch
                  />
                )}
              />
              {errors.freightTerms && (
                <p className="text-sm text-destructive-foreground">
                  {errors.freightTerms.message}
                </p>
              )}
            </div>
            <div className="col-span-12 md:col-span-6 lg:col-span-4 space-y-2">
              <Label htmlFor="defaultCarrierService" className="block">
                Default Carrier Service{' '}
                <span className="text-destructive-foreground">*</span>
              </Label>
              <Controller
                name="defaultCarrierService"
                control={control}
                render={({ field }) => (
                  <Select
                    options={defaultCarrierServiceOptions}
                    value={field.value ?? ''}
                    onChange={v => {
                      field.onChange(v);
                      void trigger('defaultCarrierService');
                    }}
                    placeholder="Select option"
                    showSearch
                  />
                )}
              />
              {errors.defaultCarrierService && (
                <p className="text-sm text-destructive-foreground">
                  {errors.defaultCarrierService.message}
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <div className="text-zinc-800 text-sm font-semibold leading-5">
            Carrier Service Account Information
          </div>
          <div className="grid grid-cols-12 items-end gap-4">
            <div className="col-span-12 md:col-span-6 lg:col-span-5 space-y-2">
              <Label htmlFor="carrier" className="block">
                Carrier{' '}
              </Label>
              <Select
                options={carrierOptions}
                placeholder="Select option"
                showSearch
              />
            </div>
            <div className="col-span-12 md:col-span-6 lg:col-span-5 space-y-2">
              <Label htmlFor="carrierAmount" className="block">
                Carrier Amount{' '}
              </Label>
              <Select
                options={carrierAmountOptions}
                placeholder="Select option"
                showSearch
              />
            </div>
            <div className="col-span-12 md:col-span-6 lg:col-span-2 space-y-2">
              <Button variant="tertiary" className="w-full">
                Add
              </Button>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <div className="text-zinc-800 text-sm font-semibold leading-5">
            Payment Methods
          </div>
          <div className="space-y-2">
            <Label htmlFor="defaultCurrency" className="block">
              Default Currency{' '}
              <span className="text-destructive-foreground">*</span>
            </Label>
            <Controller
              name="defaultCurrency"
              control={control}
              render={({ field }) => (
                <Select
                  options={defaultCurrencyOptions}
                  value={field.value ?? ''}
                  onChange={v => {
                    field.onChange(v);
                    void trigger('defaultCurrency');
                  }}
                  placeholder="Select option"
                  className="max-w-80 w-full"
                  showSearch
                />
              )}
            />
            {errors.defaultCurrency && (
              <p className="text-sm text-destructive-foreground">
                {errors.defaultCurrency.message}
              </p>
            )}
          </div>
          <div className="space-y-2">
            <Controller
              name="cashOnDeliveryCertifiedCheck"
              control={control}
              render={({ field }) => (
                <Label
                  htmlFor="cashOnDeliveryCertifiedCheck"
                  className="flex items-center gap-2"
                >
                  <Checkbox
                    id="cashOnDeliveryCertifiedCheck"
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                  Cash On Delivery - Certified Check
                </Label>
              )}
            />
            <Controller
              name="cashOnDeliveryPersonalCheck"
              control={control}
              render={({ field }) => (
                <Label
                  htmlFor="cashOnDeliveryPersonalCheck"
                  className="flex items-center gap-2"
                >
                  <Checkbox
                    id="cashOnDeliveryPersonalCheck"
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                  Cash On Delivery - Personal Check
                </Label>
              )}
            />
            <Controller
              name="creditCardPayment"
              control={control}
              render={({ field }) => (
                <Label
                  htmlFor="creditCardPayment"
                  className="flex items-center gap-2"
                >
                  <Checkbox
                    id="creditCardPayment"
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                  Credit Card Payment
                </Label>
              )}
            />
            <Controller
              name="debitCardPayment"
              control={control}
              render={({ field }) => (
                <Label
                  htmlFor="debitCardPayment"
                  className="flex items-center gap-2"
                >
                  <Checkbox
                    id="debitCardPayment"
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                  Debit Card Payment
                </Label>
              )}
            />
            <Controller
              name="electronicCheck"
              control={control}
              render={({ field }) => (
                <Label
                  htmlFor="electronicCheck"
                  className="flex items-center gap-2"
                >
                  <Checkbox
                    id="electronicCheck"
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                  Electronic Check
                </Label>
              )}
            />
            <Controller
              name="onAccount"
              control={control}
              render={({ field }) => (
                <Label htmlFor="onAccount" className="flex items-center gap-2">
                  <Checkbox
                    id="onAccount"
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                  On Account
                </Label>
              )}
            />
            <Controller
              name="nonPfasRequired"
              control={control}
              render={({ field }) => (
                <Label
                  htmlFor="nonPfasRequired"
                  className="flex items-center gap-2"
                >
                  <Checkbox
                    id="nonPfasRequired"
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                  Non - PFAS Required
                </Label>
              )}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default CarrierAndPaymentInformation;
