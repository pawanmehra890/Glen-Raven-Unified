import AddChargesModal from '@/components/dashboard/modals/create-order/charges';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

const AddLineLevelChargesModal = () => {
  const [open, setOpen] = useState<boolean>(false);

  const itemDetails = {
    image: 'https://placehold.co/80x44',
    name: 'Sunbrella® Transcend Upholstery54" Overdraw Neon 87002-0006',
    sku: '743969',
  };

  const handleApply = (charges: any, contactInfo: any) => {
    console.log('Line Level Charges Applied:', { charges, contactInfo });
    // Handle the charges data here
  };

  return (
    <>
      <Button variant={'tertiary'} onClick={() => setOpen(true)}>
        Open Add Line Level Charges Modal
      </Button>

      <AddChargesModal
        open={open}
        onClose={() => setOpen(false)}
        title="Add Line Level Charges"
        type="line-level"
        itemDetails={itemDetails}
        onApply={handleApply}
      />
    </>
  );
};

export default AddLineLevelChargesModal;
