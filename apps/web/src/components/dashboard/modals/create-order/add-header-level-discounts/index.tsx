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
import { useAuthStore } from '@glen-raven/shared';

const CHARGE_CATEGORY_PAYLOAD_DISCOUNT = {
  CallingOrganizationCode: '',
  DisplayLocalizedFieldInLocale: 'en_US_EST',
  DocumentType: '',
  IgnoreOrdering: 'Y',
  MaximumRecords: '5000',
  IsDiscount: 'Y' as const,
};

function toAddedChargeLike(raw: Record<string, unknown>): {
  id: string;
  chargeCategory: string;
  chargeName: string;
  chargeAmount: string;
  note: string;
  highPriority: boolean;
  internal: boolean;
} {
  return {
    id: (raw.id as string) ?? Date.now().toString(),
    chargeCategory: (raw.chargeCategory as string) ?? '',
    chargeName: (raw.chargeName as string) ?? '',
    chargeAmount: (raw.chargeAmount as string) ?? '',
    note: (raw.note as string) ?? '',
    highPriority: (raw.highPriority as boolean) ?? true,
    internal: (raw.internal as boolean) ?? true,
  };
}

type AddHeaderLevelDiscountsModalProps = {
  open: boolean;
  onClose: () => void;
  orderHeaderKey?: string;
  /** Called after Apply succeeds (before onClose). Use to e.g. show "Added" on the task. */
  onSaveSuccess?: () => void;
  /** Persist to order store (e.g. setHeaderDiscountsForOrder). Payload object from Apply. */
  onSave?: (data: {
    charges: Record<string, unknown>[];
    contactInfo?: Record<string, unknown>;
  }) => void;
  /** Initial discounts from order store (e.g. getHeaderDiscountsForOrder().charges). */
  initialDiscounts?: Record<string, unknown>[];
};

const AddHeaderLevelDiscountsModal = ({
  open,
  onClose,
  orderHeaderKey = mockOrderHeaderKey,
  onSaveSuccess,
  onSave,
  initialDiscounts = [],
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
    const { loginId, userToken } = useAuthStore.getState();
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
      loginid: loginId!,
      token: userToken!,
    });
    await changeOrderMutateAsync(payload);
    const toStore = discounts.map((c: any) => ({
      id: c.id,
      chargeCategory: c.chargeCategory,
      chargeName: c.chargeName,
      chargeAmount: c.chargeAmount,
      note: c.note,
      highPriority: c.highPriority,
      internal: c.internal,
    }));
    onSave?.({ charges: toStore, contactInfo });
    onSaveSuccess?.();
    onClose();
  };

  const initialAddedCharges = useMemo(
    () => initialDiscounts.map(toAddedChargeLike),
    [initialDiscounts]
  );

  return (
    <AddChargesModal
      open={open}
      onClose={onClose}
      title="Add Header Level Discounts"
      type="header-level"
      itemDetails={itemDetails}
      onApply={handleApply}
      initialCharges={initialAddedCharges}
      chargeCategoryOptions={chargeCategoryOptions}
    />
  );
};

export default AddHeaderLevelDiscountsModal;
