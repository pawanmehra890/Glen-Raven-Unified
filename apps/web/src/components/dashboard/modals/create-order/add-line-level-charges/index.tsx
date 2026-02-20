import { useEffect, useMemo } from 'react';
import {
  useCommonCodeList,
  useChargeCategoryList,
  useChangeOrder,
} from '@glen-raven/shared/hooks/orders';
import { buildChangeOrderPayload } from '@glen-raven/shared/utils';
import {
  mockLineLevelItemDetails,
  mockOrderHeaderKey,
  mockOrderLineKey,
} from '@glen-raven/shared/mocks';
import AddChargesModal from '@/components/dashboard/modals/create-order/add-charges';

const CONTACT_TYPE_PAYLOAD = {
  CodeType: 'CONTACT_TYPE',
  DisplayLocalizedFieldInLocale: 'en_US_EST',
  IgnoreOrdering: 'Y',
  OrderBy: {
    Attribute: { Desc: 'N', Name: 'CodeShortDescription' },
  },
} as const;

const CHARGE_CATEGORY_PAYLOAD = {
  CallingOrganizationCode: '',
  DisplayLocalizedFieldInLocale: 'en_US_EST',
  DocumentType: '',
  IgnoreOrdering: 'Y',
  MaximumRecords: '5000',
  IsDiscount: 'N' as const,
};

type AddLineLevelChargesModalProps = {
  open: boolean;
  onClose: () => void;
  /** Called after Apply succeeds (before onClose). Use to e.g. show green dot on Charge chip. */
  onSaveSuccess?: () => void;
  /** Persist line-level charges to order store (e.g. setLineChargesForOrder). */
  onSave?: (charges: Record<string, unknown>[]) => void;
  /** Initial charges from order store (e.g. getLineChargesForOrder). */
  initialCharges?: Record<string, unknown>[];
  orderHeaderKey?: string;
  orderLineKey?: string;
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

const AddLineLevelChargesModal = ({
  open,
  onClose,
  onSaveSuccess,
  onSave,
  initialCharges = [],
  orderHeaderKey = mockOrderHeaderKey,
  orderLineKey = mockOrderLineKey,
}: AddLineLevelChargesModalProps) => {
  const { mutateAsync: changeOrderMutateAsync } = useChangeOrder('line', {
    onError: error => console.error('Change order failed:', error),
  });

  const { mutate: fetchContactTypes, data } = useCommonCodeList('line', {
    onError: error => {
      console.error('Failed to load contact types:', error);
    },
  });

  const { mutate: fetchChargeCategories, data: chargeCategoryData } =
    useChargeCategoryList('line', {
      onError: error => {
        console.error('Failed to load charge categories:', error);
      },
    });

  const contactTypeOptions = useMemo(() => {
    const list = data?.CommonCode;
    if (!list) return [];
    return list.map(item => ({
      value: item.CodeValue,
      label: item.CodeShortDescription,
    }));
  }, [data]);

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
      fetchContactTypes(CONTACT_TYPE_PAYLOAD);
      fetchChargeCategories(CHARGE_CATEGORY_PAYLOAD);
    }
  }, [open, fetchContactTypes, fetchChargeCategories]);

  const itemDetails = mockLineLevelItemDetails;

  const handleApply = async (charges: any, contactInfo: any) => {
    const payload = buildChangeOrderPayload({
      orderHeaderKey,
      orderLineKey,
      lineCharges: charges.map((c: any) => ({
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
    const toStore = charges.map((c: any) => ({
      id: c.id,
      chargeCategory: c.chargeCategory,
      chargeName: c.chargeName,
      chargeAmount: c.chargeAmount,
      note: c.note,
      highPriority: c.highPriority,
      internal: c.internal,
    }));
    onSave?.(toStore);
    onSaveSuccess?.();
    onClose();
  };

  const initialAddedCharges = useMemo(
    () => initialCharges.map(toAddedChargeLike),
    [initialCharges]
  );

  return (
    <AddChargesModal
      open={open}
      onClose={onClose}
      title="Add Line Level Charges"
      type="line-level"
      itemDetails={itemDetails}
      onApply={handleApply}
      initialCharges={initialAddedCharges}
      contactTypeOptions={contactTypeOptions}
      chargeCategoryOptions={chargeCategoryOptions}
    />
  );
};

export default AddLineLevelChargesModal;
