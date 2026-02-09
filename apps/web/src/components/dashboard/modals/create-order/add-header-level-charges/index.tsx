import AddChargesModal from '@/components/dashboard/modals/create-order/add-charges';

type AddHeaderLevelChargesModalProps = {
  open: boolean;
  onClose: () => void;
};

const AddHeaderLevelChargesModal = ({
  open,
  onClose,
}: AddHeaderLevelChargesModalProps) => {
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
      title="Add Header Level Charges"
      type="header-level"
      itemDetails={itemDetails}
      onApply={handleApply}
    />
  );
};

export default AddHeaderLevelChargesModal;
