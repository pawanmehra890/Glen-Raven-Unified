import { Controller, useFormContext } from 'react-hook-form';
import Select from '@/components/input/select';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { CreateBusinessFormData } from '@/schemas/create-business.schema';
import {
  parentCustomerOptions,
  statusOptions,
  dbDunsNumberOptions,
  relationshipTypeOptions,
  verticalOptions,
  partnershipLevelOptions,
} from '@/constants/create-business-options';

const BasicInformation = () => {
  const {
    register,
    control,
    trigger,
    formState: { errors },
  } = useFormContext<CreateBusinessFormData>();

  return (
    <>
      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-12 lg:col-span-6 space-y-2">
          <Label htmlFor="customerId" className="block">
            Customer ID <span className="text-destructive-foreground">*</span>
          </Label>
          <Input
            id="customerId"
            placeholder="T325436567"
            {...register('customerId')}
          />
          {errors.customerId && (
            <p className="text-sm text-destructive-foreground">
              {errors.customerId.message}
            </p>
          )}
        </div>
        <div className="col-span-12 lg:col-span-6 space-y-2">
          <Label htmlFor="organizationName" className="block">
            Organization Name{' '}
            <span className="text-destructive-foreground">*</span>
          </Label>
          <Input
            id="organizationName"
            placeholder="Acme Corporation"
            {...register('organizationName')}
          />
          {errors.organizationName && (
            <p className="text-sm text-destructive-foreground">
              {errors.organizationName.message}
            </p>
          )}
        </div>
        <div className="col-span-12 lg:col-span-6 space-y-2">
          <Label htmlFor="website" className="block">
            Website <span className="text-destructive-foreground">*</span>
          </Label>
          <Input
            id="website"
            placeholder="https://www.acme.com"
            {...register('website')}
          />
          {errors.website && (
            <p className="text-sm text-destructive-foreground">
              {errors.website.message}
            </p>
          )}
        </div>
        <div className="col-span-12 lg:col-span-6 space-y-2">
          <Label htmlFor="parentCustomer" className="block">
            Parent Customer{' '}
            <span className="text-destructive-foreground">*</span>
          </Label>
          <Controller
            name="parentCustomer"
            control={control}
            render={({ field }) => (
              <Select
                options={parentCustomerOptions}
                value={field.value ?? ''}
                onChange={v => {
                  field.onChange(v);
                  void trigger('parentCustomer');
                }}
                placeholder="Select option"
                showSearch
              />
            )}
          />
          {errors.parentCustomer && (
            <p className="text-sm text-destructive-foreground">
              {errors.parentCustomer.message}
            </p>
          )}
        </div>
        <div className="col-span-12 lg:col-span-6 space-y-2">
          <Label htmlFor="status" className="block">
            Status <span className="text-destructive-foreground">*</span>
          </Label>
          <Controller
            name="status"
            control={control}
            render={({ field }) => (
              <Select
                options={statusOptions}
                value={field.value ?? ''}
                onChange={v => {
                  field.onChange(v);
                  void trigger('status');
                }}
                placeholder="Select option"
                showSearch
              />
            )}
          />
          {errors.status && (
            <p className="text-sm text-destructive-foreground">
              {errors.status.message}
            </p>
          )}
        </div>
        <div className="col-span-12 lg:col-span-6 space-y-2">
          <Label htmlFor="dbDunsNumber" className="block">
            DB D-U-N-S Number{' '}
            <span className="text-destructive-foreground">*</span>
          </Label>
          <Controller
            name="dbDunsNumber"
            control={control}
            render={({ field }) => (
              <Select
                options={dbDunsNumberOptions}
                value={field.value ?? ''}
                onChange={v => {
                  field.onChange(v);
                  void trigger('dbDunsNumber');
                }}
                placeholder="Select option"
                showSearch
              />
            )}
          />
          {errors.dbDunsNumber && (
            <p className="text-sm text-destructive-foreground">
              {errors.dbDunsNumber.message}
            </p>
          )}
        </div>
        <div className="col-span-12 lg:col-span-6 space-y-2">
          <Label htmlFor="relationshipType" className="block">
            Relationship Type{' '}
            <span className="text-destructive-foreground">*</span>
          </Label>
          <Controller
            name="relationshipType"
            control={control}
            render={({ field }) => (
              <Select
                options={relationshipTypeOptions}
                value={field.value ?? ''}
                onChange={v => {
                  field.onChange(v);
                  void trigger('relationshipType');
                }}
                placeholder="Select option"
                showSearch
              />
            )}
          />
          {errors.relationshipType && (
            <p className="text-sm text-destructive-foreground">
              {errors.relationshipType.message}
            </p>
          )}
        </div>
      </div>

      <p className="text-zinc-800 text-lg font-semibold">Member Level</p>
      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-12 lg:col-span-6 space-y-2">
          <Label htmlFor="vertical" className="block">
            Vertical <span className="text-destructive-foreground">*</span>
          </Label>
          <Controller
            name="vertical"
            control={control}
            render={({ field }) => (
              <Select
                options={verticalOptions}
                value={field.value ?? ''}
                onChange={v => {
                  field.onChange(v);
                  void trigger('vertical');
                }}
                placeholder="Select option"
                showSearch
              />
            )}
          />
          {errors.vertical && (
            <p className="text-sm text-destructive-foreground">
              {errors.vertical.message}
            </p>
          )}
        </div>
      </div>
      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-12 lg:col-span-6 space-y-2">
          <Label htmlFor="partnershipLevel" className="block">
            Partnership Level{' '}
            <span className="text-destructive-foreground">*</span>
          </Label>
          <Controller
            name="partnershipLevel"
            control={control}
            render={({ field }) => (
              <Select
                options={partnershipLevelOptions}
                value={field.value ?? ''}
                onChange={v => {
                  field.onChange(v);
                  void trigger('partnershipLevel');
                }}
                placeholder="Select option"
                showSearch
              />
            )}
          />
          {errors.partnershipLevel && (
            <p className="text-sm text-destructive-foreground">
              {errors.partnershipLevel.message}
            </p>
          )}
        </div>
        <div className="col-span-12 lg:col-span-6 space-y-2">
          <Label htmlFor="partnershipExpirationDate" className="block">
            Partnership Expiration Date{' '}
            <span className="text-destructive-foreground">*</span>
          </Label>
          <Input
            type="date"
            id="partnershipExpirationDate"
            {...register('partnershipExpirationDate')}
          />
          {errors.partnershipExpirationDate && (
            <p className="text-sm text-destructive-foreground">
              {errors.partnershipExpirationDate.message}
            </p>
          )}
        </div>
      </div>
    </>
  );
};

export default BasicInformation;
