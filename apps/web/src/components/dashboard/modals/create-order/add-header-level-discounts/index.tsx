import { useEffect, useMemo } from 'react';
import {
  useChargeCategoryList,
  useChangeOrder,
} from '@glen-raven/shared/hooks/orders';
import { buildChangeOrderHeaderPayload } from '@glen-raven/shared/utils';
import {
  mockLineLevelItemDetails,
  mockOrderHeaderKey,
} from '@glen-raven/shared/mocks';
import AddChargesModal from '@/components/dashboard/modals/create-order/add-charges';

const CHARGE_CATEGORY_PAYLOAD_DISCOUNT = {
  CallingOrganizationCode: '',
  DisplayLocalizedFieldInLocale: 'en_US_EST',
  DocumentType: '',
  IgnoreOrdering: 'Y',
  MaximumRecords: '5000',
  IsDiscount: 'Y' as const,
};

type AddHeaderLevelDiscountsModalProps = {
  open: boolean;
  onClose: () => void;
  orderHeaderKey?: string;
  /** Called after Apply succeeds (before onClose). Use to e.g. show "Added" on the task. */
  onSaveSuccess?: () => void;
};

const AddHeaderLevelDiscountsModal = ({
  open,
  onClose,
  orderHeaderKey = mockOrderHeaderKey,
  onSaveSuccess,
}: AddHeaderLevelDiscountsModalProps) => {
  const { mutateAsync: changeOrderMutateAsync } = useChangeOrder('header', {
    onError: error => console.error('Change order failed:', error),
  });

  const { mutate: fetchChargeCategories, data: chargeCategoryData } =
    useChargeCategoryList('header', {
      onError: error =>
        console.error('Failed to load charge categories:', error),
    });

  const chargeCategoryOptions = useMemo(() => {
    const list = chargeCategoryData?.ChargeCategory;
    if (!list) return [];
    return list.map(item => ({
      value: item.ChargeCategory,
      label: item.Description,
    }));
  }, [chargeCategoryData]);

  useEffect(() => {
    if (open) {
      fetchChargeCategories(CHARGE_CATEGORY_PAYLOAD_DISCOUNT);
    }
  }, [open, fetchChargeCategories]);

  const itemDetails = mockLineLevelItemDetails;

  const handleApply = async (discounts: any, contactInfo: any) => {
    const payload = buildChangeOrderHeaderPayload({
      orderHeaderKey,
      headerCharges: discounts.map((c: any) => ({
        chargeCategory: c.chargeCategory,
        chargeName: c.chargeName,
        chargeAmount: c.chargeAmount,
        note: c.note,
      })),
      contactInfo: {
        contactType: contactInfo.contactType,
        contactDetails: contactInfo.contactDetails,
      },
    });
    await changeOrderMutateAsync(payload);
    onSaveSuccess?.();
    onClose();
  };

  return (
    <AddChargesModal
      open={open}
      onClose={onClose}
      title="Add Header Level Discounts"
      type="header-level"
      itemDetails={itemDetails}
      onApply={handleApply}
      chargeCategoryOptions={chargeCategoryOptions}
    />
  );
};

export default AddHeaderLevelDiscountsModal;
