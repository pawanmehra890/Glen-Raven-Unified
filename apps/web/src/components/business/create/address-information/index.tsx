import { Controller, useFormContext } from 'react-hook-form';
import Select from '@/components/input/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import type { CreateBusinessFormData } from '@/schemas/create-business.schema';
import {
  countryRegionOptions,
  stateOptions,
} from '@/constants/create-business-options';

const AddressInformation = () => {
  const {
    register,
    control,
    trigger,
    formState: { errors },
  } = useFormContext<CreateBusinessFormData>();

  return (
    <>
      <div className="space-y-6">
        <div className="space-y-2">
          <div className="text-zinc-800 text-sm font-semibold leading-5">
            Sold To Address
          </div>
          <Controller
            name="useShippingAddress"
            control={control}
            render={({ field }) => (
              <Label
                htmlFor="useShippingAddress"
                className="flex items-center gap-2"
              >
                <Checkbox
                  id="useShippingAddress"
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
                Use Shipping Address
              </Label>
            )}
          />
        </div>

        <div className="space-y-2">
          <div className="text-zinc-800 text-sm font-semibold leading-5">
            Shipping Address
          </div>
          <div className="grid grid-cols-12 gap-4">
            <div className="col-span-12 lg:col-span-6 space-y-2">
              <Label htmlFor="countryRegion" className="block">
                Country/Region{' '}
                <span className="text-destructive-foreground">*</span>
              </Label>
              <Controller
                name="countryRegion"
                control={control}
                render={({ field }) => (
                  <Select
                    options={countryRegionOptions}
                    value={field.value ?? ''}
                    onChange={v => {
                      field.onChange(v);
                      void trigger('countryRegion');
                    }}
                    placeholder="Select option"
                    showSearch
                  />
                )}
              />
              {errors.countryRegion && (
                <p className="text-sm text-destructive-foreground">
                  {errors.countryRegion.message}
                </p>
              )}
            </div>
          </div>
          <div className="grid grid-cols-12 gap-4">
            <div className="col-span-12 lg:col-span-6 space-y-2">
              <Label className="block">
                Address Type{' '}
                <span className="text-destructive-foreground">*</span>
              </Label>
              <Controller
                name="addressType"
                control={control}
                render={({ field }) => (
                  <RadioGroup
                    value={field.value ?? 'commercial'}
                    onValueChange={field.onChange}
                    className="flex items-center gap-3"
                  >
                    <div className="flex items-center gap-3">
                      <RadioGroupItem value="commercial" id="commercial" />
                      <Label htmlFor="commercial">Commercial</Label>
                    </div>
                    <div className="flex items-center gap-3">
                      <RadioGroupItem value="residential" id="residential" />
                      <Label htmlFor="residential">Residential</Label>
                    </div>
                  </RadioGroup>
                )}
              />
            </div>
          </div>
          <div className="grid grid-cols-12 gap-4">
            <div className="col-span-12 lg:col-span-6 space-y-2">
              <Label htmlFor="telephone" className="block">
                Telephone <span className="text-destructive-foreground">*</span>
              </Label>
              <Input
                id="telephone"
                placeholder="Enter Value"
                {...register('telephone')}
              />
              {errors.telephone && (
                <p className="text-sm text-destructive-foreground">
                  {errors.telephone.message}
                </p>
              )}
            </div>
            <div className="col-span-12 lg:col-span-6 space-y-2">
              <Label htmlFor="email" className="block">
                Email <span className="text-destructive-foreground">*</span>
              </Label>
              <Input
                type="email"
                id="email"
                placeholder="Enter Value"
                {...register('email')}
              />
              {errors.email && (
                <p className="text-sm text-destructive-foreground">
                  {errors.email.message}
                </p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <div className="text-zinc-800 text-sm font-semibold leading-5">
              Address
            </div>
            <div className="grid grid-cols-12 gap-4">
              <div className="col-span-12 space-y-2">
                <Label htmlFor="addressLine1" className="block">
                  Address Line 1{' '}
                  <span className="text-destructive-foreground">*</span>
                </Label>
                <Input
                  id="addressLine1"
                  placeholder="Enter Value"
                  {...register('addressLine1')}
                />
                {errors.addressLine1 && (
                  <p className="text-sm text-destructive-foreground">
                    {errors.addressLine1.message}
                  </p>
                )}
              </div>
              <div className="col-span-12 space-y-2">
                <Label htmlFor="addressLine2" className="block">
                  Address Line 2{' '}
                  <span className="text-destructive-foreground">*</span>
                </Label>
                <Input
                  id="addressLine2"
                  placeholder="Enter Value"
                  {...register('addressLine2')}
                />
                {errors.addressLine2 && (
                  <p className="text-sm text-destructive-foreground">
                    {errors.addressLine2.message}
                  </p>
                )}
              </div>
              <div className="col-span-12 md:col-span-6 lg:col-span-4 space-y-2">
                <Label htmlFor="city" className="block">
                  City <span className="text-destructive-foreground">*</span>
                </Label>
                <Input
                  id="city"
                  placeholder="Enter Value"
                  {...register('city')}
                />
                {errors.city && (
                  <p className="text-sm text-destructive-foreground">
                    {errors.city.message}
                  </p>
                )}
              </div>
              <div className="col-span-12 md:col-span-6 lg:col-span-4 space-y-2">
                <Label htmlFor="state" className="block">
                  State <span className="text-destructive-foreground">*</span>
                </Label>
                <Controller
                  name="state"
                  control={control}
                  render={({ field }) => (
                    <Select
                      options={stateOptions}
                      value={field.value ?? ''}
                      onChange={v => {
                        field.onChange(v);
                        void trigger('state');
                      }}
                      placeholder="Select option"
                      showSearch
                    />
                  )}
                />
                {errors.state && (
                  <p className="text-sm text-destructive-foreground">
                    {errors.state.message}
                  </p>
                )}
              </div>
              <div className="col-span-12 md:col-span-6 lg:col-span-4 space-y-2">
                <Label htmlFor="zipCode" className="block">
                  Zip Code{' '}
                  <span className="text-destructive-foreground">*</span>
                </Label>
                <Input
                  id="zipCode"
                  placeholder="Enter Value"
                  {...register('zipCode')}
                />
                {errors.zipCode && (
                  <p className="text-sm text-destructive-foreground">
                    {errors.zipCode.message}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <div className="text-zinc-800 text-sm font-semibold leading-5">
            Billing Address
          </div>
          <Controller
            name="sameAsShippingAddress"
            control={control}
            render={({ field }) => (
              <Label
                htmlFor="sameAsShippingAddress"
                className="flex items-center gap-2"
              >
                <Checkbox
                  id="sameAsShippingAddress"
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
                Same as Shipping Address
              </Label>
            )}
          />
        </div>

        <div className="space-y-2">
          <div className="text-zinc-800 text-sm font-semibold leading-5">
            Tax Exempt
          </div>
          <div className="grid grid-cols-12 gap-4">
            <div className="col-span-12 lg:col-span-6 space-y-2">
              <Controller
                name="isTaxExempted"
                control={control}
                render={({ field }) => (
                  <Label
                    htmlFor="isTaxExempted"
                    className="flex items-center gap-2"
                  >
                    <Checkbox
                      id="isTaxExempted"
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                    Is Tax Exempted
                  </Label>
                )}
              />
            </div>
          </div>
          <div className="grid grid-cols-12 gap-4">
            <div className="col-span-12 md:col-span-6 lg:col-span-4 space-y-2">
              <Label htmlFor="taxExemptionCode" className="block">
                Tax Exemption Code{' '}
                <span className="text-destructive-foreground">*</span>
              </Label>
              <Input
                id="taxExemptionCode"
                placeholder="Enter Value"
                {...register('taxExemptionCode')}
              />
              {errors.taxExemptionCode && (
                <p className="text-sm text-destructive-foreground">
                  {errors.taxExemptionCode.message}
                </p>
              )}
            </div>
            <div className="col-span-12 md:col-span-6 lg:col-span-4 space-y-2">
              <Label htmlFor="taxCertificate" className="block">
                Tax Certificate File{' '}
                <span className="text-destructive-foreground">*</span>
              </Label>
              <Input
                id="taxCertificate"
                placeholder="Enter Value"
                {...register('taxCertificate')}
              />
              {errors.taxCertificate && (
                <p className="text-sm text-destructive-foreground">
                  {errors.taxCertificate.message}
                </p>
              )}
            </div>
            <div className="col-span-12 md:col-span-6 lg:col-span-4 space-y-2">
              <Label htmlFor="expirationDate" className="block">
                Expiration Date{' '}
                <span className="text-destructive-foreground">*</span>
              </Label>
              <Input
                type="date"
                id="expirationDate"
                placeholder="Enter Value"
                {...register('expirationDate')}
              />
              {errors.expirationDate && (
                <p className="text-sm text-destructive-foreground">
                  {errors.expirationDate.message}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AddressInformation;
