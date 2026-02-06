import AddChargesModal from '@/components/dashboard/modals/create-order/charges';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

const AddHeaderLevelDiscountsModal = () => {
  const [open, setOpen] = useState<boolean>(false);

  const itemDetails = {
    image: 'https://placehold.co/80x44',
    name: 'Sunbrella® Transcend Upholstery54" Overdraw Neon 87002-0006',
    sku: '743969',
  };

  const handleApply = (discounts: any, contactInfo: any) => {
    console.log('Header Level Discounts Applied:', { discounts, contactInfo });
    // Handle the discounts data here
  };

  return (
    <>
      <Button variant={'tertiary'} onClick={() => setOpen(true)}>
        Open Add Header Level Discounts Modal
      </Button>

      <AddChargesModal
        open={open}
        onClose={() => setOpen(false)}
        title="Add Header Level Discounts"
        type="header-level"
        itemDetails={itemDetails}
        onApply={handleApply}
      />
    </>
  );
};

export default AddHeaderLevelDiscountsModal;
