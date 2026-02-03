import Select from '@/components/input/select';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const BasicInformation = () => {
  return (
    <>
      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-12 lg:col-span-6 space-y-2">
          <Label htmlFor="customer-id" className="block">
            Customer ID
          </Label>
          <Input id="customer-id" placeholder="T325436567" />
        </div>
        <div className="col-span-12 lg:col-span-6 space-y-2">
          <Label htmlFor="organization-name" className="block">
            Organization Name{' '}
            <span className="text-destructive-foreground">*</span>
          </Label>
          <Input id="organization-name" placeholder="Acme Corporation" />
        </div>
        <div className="col-span-12 lg:col-span-6 space-y-2">
          <Label htmlFor="website" className="block">
            Website
          </Label>
          <Input id="website" placeholder="https://www.acme.com" />
        </div>
        <div className="col-span-12 lg:col-span-6 space-y-2">
          <Label htmlFor="parent-customer" className="block">
            Parent Customer{' '}
          </Label>
          <Select
            options={[]}
            // value={}
            // onChange={v => setValue(v)}
            placeholder={'Select option'}
            showSearch
          />
        </div>
        <div className="col-span-12 lg:col-span-6 space-y-2">
          <Label htmlFor="status" className="block">
            Status
          </Label>
          <Select
            options={[]}
            // value={}
            // onChange={v => setValue(v)}
            placeholder={'Select option'}
            showSearch
          />
        </div>
        <div className="col-span-12 lg:col-span-6 space-y-2">
          <Label htmlFor="db-duns-number" className="block">
            DB D-U-N-S Number{' '}
          </Label>
          <Select
            options={[]}
            // value={}
            // onChange={v => setValue(v)}
            placeholder={'Select option'}
            showSearch
          />
        </div>
        <div className="col-span-12 lg:col-span-6 space-y-2">
          <Label htmlFor="relationship-type" className="block">
            Relationship Type{' '}
          </Label>
          <Select
            options={[]}
            // value={}
            // onChange={v => setValue(v)}
            placeholder={'Select option'}
            showSearch
          />
        </div>
      </div>

      <p className="text-zinc-800 text-lg font-semibold">Member Level</p>
      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-12 lg:col-span-6 space-y-2">
          <Label htmlFor="vertical" className="block">
            Vertical
          </Label>
          <Select
            options={[]}
            // value={}
            // onChange={v => setValue(v)}
            placeholder={'Select option'}
            showSearch
          />
        </div>
        <div className="col-span-12 lg:col-span-6 space-y-2">
          <Label htmlFor="partnership-level" className="block">
            Partnership Level{' '}
          </Label>
          <Select
            options={[]}
            // value={}
            // onChange={v => setValue(v)}
            placeholder={'Select option'}
            showSearch
          />
        </div>
        <div className="col-span-12 lg:col-span-6 space-y-2">
          <Label htmlFor="partnership-expiration-date" className="block">
            Partnership Expiration Date{' '}
          </Label>
          <Select
            options={[]}
            // value={}
            // onChange={v => setValue(v)}
            placeholder={'Select option'}
            showSearch
          />
        </div>
      </div>
    </>
  );
};

export default BasicInformation;
