import { Controller, useFormContext } from 'react-hook-form';
import Select from '@/components/input/select';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { CreateBusinessFormData } from '@/schemas/create-business.schema';
import { notificationTypeOptions } from '@/constants/create-business-options';

const ContactInformation = () => {
  const {
    register,
    control,
    trigger,
    formState: { errors },
  } = useFormContext<CreateBusinessFormData>();

  return (
    <>
      <div className="space-y-6">
        <div className="flex items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="text-zinc-800 text-sm font-semibold leading-5">
              Contact Type
            </div>
            <div className="text-zinc-800 text-lg font-normal">AP Contact</div>
          </div>
          <div className="space-y-2">
            <div className="text-zinc-800 text-sm font-semibold leading-5">
              Status
            </div>
            <div className="py-1 px-2 bg-green-800 rounded-sm">
              <div className="justify-start text-white text-xs font-semibold leading-4">
                Active
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-4">
          <div className="col-span-12 md:col-span-6 lg:col-span-4 space-y-2">
            <Label htmlFor="firstName" className="block">
              First Name <span className="text-destructive-foreground">*</span>
            </Label>
            <Input
              id="firstName"
              placeholder="Enter First Name"
              {...register('firstName')}
            />
            {errors.firstName && (
              <p className="text-sm text-destructive-foreground">
                {errors.firstName.message}
              </p>
            )}
          </div>
          <div className="col-span-12 md:col-span-6 lg:col-span-4 space-y-2">
            <Label htmlFor="middleName" className="block">
              Middle Name <span className="text-destructive-foreground">*</span>
            </Label>
            <Input
              id="middleName"
              placeholder="Enter Middle Name"
              {...register('middleName')}
            />
            {errors.middleName && (
              <p className="text-sm text-destructive-foreground">
                {errors.middleName.message}
              </p>
            )}
          </div>
          <div className="col-span-12 md:col-span-6 lg:col-span-4 space-y-2">
            <Label htmlFor="lastName" className="block">
              Last Name <span className="text-destructive-foreground">*</span>
            </Label>
            <Input
              id="lastName"
              placeholder="Enter Last Name"
              {...register('lastName')}
            />
            {errors.lastName && (
              <p className="text-sm text-destructive-foreground">
                {errors.lastName.message}
              </p>
            )}
          </div>
          <div className="col-span-12 md:col-span-6 lg:col-span-4 space-y-2">
            <Label htmlFor="jobTitle" className="block">
              Job Title <span className="text-destructive-foreground">*</span>
            </Label>
            <Input
              id="jobTitle"
              placeholder="Enter Job Title"
              {...register('jobTitle')}
            />
            {errors.jobTitle && (
              <p className="text-sm text-destructive-foreground">
                {errors.jobTitle.message}
              </p>
            )}
          </div>
          <div className="col-span-12 md:col-span-6 lg:col-span-4 space-y-2">
            <Label htmlFor="department" className="block">
              Department <span className="text-destructive-foreground">*</span>
            </Label>
            <Input
              id="department"
              placeholder="Enter Department"
              {...register('department')}
            />
            {errors.department && (
              <p className="text-sm text-destructive-foreground">
                {errors.department.message}
              </p>
            )}
          </div>
          <div className="col-span-12 md:col-span-6 lg:col-span-4 space-y-2">
            <Label htmlFor="notificationType" className="block">
              Notification Type{' '}
              <span className="text-destructive-foreground">*</span>
            </Label>
            <Controller
              name="notificationType"
              control={control}
              render={({ field }) => (
                <Select
                  options={notificationTypeOptions}
                  value={field.value ?? ''}
                  onChange={v => {
                    field.onChange(v);
                    void trigger('notificationType');
                  }}
                  placeholder="Select option"
                  showSearch
                />
              )}
            />
            {errors.notificationType && (
              <p className="text-sm text-destructive-foreground">
                {errors.notificationType.message}
              </p>
            )}
          </div>
          <div className="col-span-12 lg:col-span-6 space-y-2">
            <Label htmlFor="emailId" className="block">
              Email ID <span className="text-destructive-foreground">*</span>
            </Label>
            <Input
              id="emailId"
              placeholder="Enter Email ID"
              {...register('emailId')}
            />
            {errors.emailId && (
              <p className="text-sm text-destructive-foreground">
                {errors.emailId.message}
              </p>
            )}
          </div>
          <div className="col-span-12 lg:col-span-6 space-y-2">
            <Label htmlFor="invoiceEmailId" className="block">
              Invoice Email ID{' '}
              <span className="text-destructive-foreground">*</span>
            </Label>
            <Input
              id="invoiceEmailId"
              placeholder="Enter Invoice Email ID"
              {...register('invoiceEmailId')}
            />
            {errors.invoiceEmailId && (
              <p className="text-sm text-destructive-foreground">
                {errors.invoiceEmailId.message}
              </p>
            )}
          </div>
          <div className="col-span-12 lg:col-span-6 space-y-2">
            <Label htmlFor="mobileNumber" className="block">
              Mobile Number{' '}
              <span className="text-destructive-foreground">*</span>
            </Label>
            <Input
              id="mobileNumber"
              placeholder="Enter Mobile Number"
              {...register('mobileNumber')}
            />
            {errors.mobileNumber && (
              <p className="text-sm text-destructive-foreground">
                {errors.mobileNumber.message}
              </p>
            )}
          </div>
          <div className="col-span-12 lg:col-span-6 space-y-2">
            <Label htmlFor="telephoneNumber" className="block">
              Telephone Number{' '}
              <span className="text-destructive-foreground">*</span>
            </Label>
            <Input
              id="telephoneNumber"
              placeholder="Enter Telephone Number"
              {...register('telephoneNumber')}
            />
            {errors.telephoneNumber && (
              <p className="text-sm text-destructive-foreground">
                {errors.telephoneNumber.message}
              </p>
            )}
          </div>
          <div className="col-span-12 lg:col-span-6 space-y-2">
            <Label htmlFor="eveningPhone" className="block">
              Evening Phone{' '}
              <span className="text-destructive-foreground">*</span>
            </Label>
            <Input
              id="eveningPhone"
              placeholder="Enter Evening Phone"
              {...register('eveningPhone')}
            />
            {errors.eveningPhone && (
              <p className="text-sm text-destructive-foreground">
                {errors.eveningPhone.message}
              </p>
            )}
          </div>
          <div className="col-span-12 lg:col-span-6 space-y-2">
            <Label htmlFor="dayFax" className="block">
              Day Fax <span className="text-destructive-foreground">*</span>
            </Label>
            <Input
              id="dayFax"
              placeholder="Enter Day Fax"
              {...register('dayFax')}
            />
            {errors.dayFax && (
              <p className="text-sm text-destructive-foreground">
                {errors.dayFax.message}
              </p>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default ContactInformation;
