import AddChargesModal from '@/components/dashboard/modals/create-order/add-charges';

type AddHeaderLevelDiscountsModalProps = {
  open: boolean;
  onClose: () => void;
};

const AddHeaderLevelDiscountsModal = ({
  open,
  onClose,
}: AddHeaderLevelDiscountsModalProps) => {
  const itemDetails = {
    image: 'https://placehold.co/80x44',
    name: 'Sunbrella® Transcend Upholstery54" Overdraw Neon 87002-0006',
    sku: '743969',
  };

  const handleApply = (discounts: any, contactInfo: any) => {
    console.log('Header Level Discounts Applied:', {
      discounts,
      contactInfo,
    });
    onClose(); // optional auto-close
  };

  return (
    <AddChargesModal
      open={open}
      onClose={onClose}
      title="Add Header Level Discounts"
      type="header-level"
      itemDetails={itemDetails}
      onApply={handleApply}
    />
  );
};

export default AddHeaderLevelDiscountsModal;
