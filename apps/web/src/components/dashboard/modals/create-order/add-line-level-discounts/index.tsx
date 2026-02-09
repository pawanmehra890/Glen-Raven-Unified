import AddChargesModal from '@/components/dashboard/modals/create-order/add-charges';

type AddLineLevelDiscountsModalProps = {
  open: boolean;
  onClose: () => void;
};

const AddLineLevelDiscountsModal = ({
  open,
  onClose,
}: AddLineLevelDiscountsModalProps) => {
  const itemDetails = {
    image: 'https://placehold.co/80x44',
    name: 'Sunbrella® Transcend Upholstery54" Overdraw Neon 87002-0006',
    sku: '743969',
  };

  const handleApply = (discounts: any, contactInfo: any) => {
    console.log('Line Level Discounts Applied:', {
      discounts,
      contactInfo,
    });
    onClose(); // optional auto-close
  };

  return (
    <AddChargesModal
      open={open}
      onClose={onClose}
      title="Add Line Level Discounts"
      type="line-level"
      itemDetails={itemDetails}
      onApply={handleApply}
    />
  );
};

export default AddLineLevelDiscountsModal;
