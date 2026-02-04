import { useState } from 'react';
import { UserCalendarIcon } from '@/assets/icons';
import CustomerSelectModal from '@/components/dashboard/modals/customer-select';

const CustomerContact = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex items-center gap-[26px]">
      <div className="shrink-0 w-[60px] h-[60px] rounded-full bg-[#4F6BED]/10 flex items-center justify-center">
        <UserCalendarIcon color="#4F6BED" />
      </div>
      <div className="flex flex-col gap-2">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center justify-center bg-tertiary text-tertiary-foreground hover:bg-tertiary/90 rounded-sm py-[6.5px] px-4 text-sm focus:outline-none focus:ring-2 focus:ring-tertiary/40 cursor-pointer"
        >
          Select Contact
        </button>
      </div>

      <CustomerSelectModal
        open={open}
        onClose={() => setOpen(false)}
        onAttach={contactValue => console.log('Attach contact', contactValue)}
      />
    </div>
  );
};

export default CustomerContact;
