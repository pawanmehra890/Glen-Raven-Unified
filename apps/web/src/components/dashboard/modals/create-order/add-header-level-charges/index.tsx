import AddChargesModal from '@/components/dashboard/modals/create-order/add-charges';

type AddLineLevelChargesModalProps = {
  open: boolean;
  onClose: () => void;
};

const AddLineLevelChargesModal = ({
  open,
  onClose,
}: AddLineLevelChargesModalProps) => {
  const itemDetails = {
    image: 'https://placehold.co/80x44',
    name: 'Sunbrella® Transcend Upholstery54" Overdraw Neon 87002-0006',
    sku: '743969',
  };

  const handleApply = (charges: any, contactInfo: any) => {
    console.log('Line Level Charges Applied:', { charges, contactInfo });
    onClose(); // optional auto-close
  };

  return (
    <AddChargesModal
      open={open}
      onClose={onClose}
      title="Add Line Level Charges"
      type="line-level"
      itemDetails={itemDetails}
      onApply={handleApply}
    />
  );
};

export default AddLineLevelChargesModal;
