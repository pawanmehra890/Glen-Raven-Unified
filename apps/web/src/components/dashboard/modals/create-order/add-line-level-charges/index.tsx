import { useEffect, useMemo } from 'react';
import {
  useCommonCodeList,
  useChargeCategoryList,
  useChangeOrder,
} from '@glen-raven/shared/hooks/orders';
import { buildChangeOrderPayload } from '@glen-raven/shared/utils';
import { mockLineLevelItemDetails, mockOrderHeaderKey, mockOrderLineKey } from '@glen-raven/shared/mocks';
import AddChargesModal from '@/components/dashboard/modals/create-order/add-charges';

const CONTACT_TYPE_PAYLOAD = {
  CommonCode: {
    CodeType: 'CONTACT_TYPE',
    DisplayLocalizedFieldInLocale: 'en_US_EST',
    IgnoreOrdering: 'Y',
    OrderBy: {
      Attribute: { Desc: 'N', Name: 'CodeShortDescription' },
    },
  },
} as const;

const CHARGE_CATEGORY_PAYLOAD = {
  ChargeCategory: {
    DisplayLocalizedFieldInLocale: 'en_US_EST',
    IgnoreOrdering: 'Y',
    MaximumRecords: '5000',
    IsDiscount: 'N' as const,
  },
};

type AddLineLevelChargesModalProps = {
  open: boolean;
  onClose: () => void;
  /** When provided, Apply will call ChangeOrder API; otherwise mock keys are used for demo */
  orderHeaderKey?: string;
  orderLineKey?: string;
};

const AddLineLevelChargesModal = ({
  open,
  onClose,
  orderHeaderKey = mockOrderHeaderKey,
  orderLineKey = mockOrderLineKey,
}: AddLineLevelChargesModalProps) => {
  const { mutateAsync: changeOrderMutateAsync } = useChangeOrder('line', {
    onError: error => console.error('Change order failed:', error),
  });

  const {
    mutate: fetchContactTypes,
    data,
  } = useCommonCodeList('line', {
    onError: error => {
      console.error('Failed to load contact types:', error);
    },
  });

  const {
    mutate: fetchChargeCategories,
    data: chargeCategoryData,
  } = useChargeCategoryList('line', {
    onError: error => {
      console.error('Failed to load charge categories:', error);
    },
  });

  const contactTypeOptions = useMemo(() => {
    const list = data?.CommonCodeList?.CommonCode;
    if (!list) return [];
    return list.map(item => ({
      value: item.CodeValue,
      label: item.CodeShortDescription,
    }));
  }, [data]);

  const chargeCategoryOptions = useMemo(() => {
    const list = chargeCategoryData?.ChargeCategoryList?.ChargeCategory;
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
    onClose();
  };

  return (
    <AddChargesModal
      open={open}
      onClose={onClose}
      title="Add Line Level Charges"
      type="line-level"
      itemDetails={itemDetails}
      onApply={handleApply}
      contactTypeOptions={contactTypeOptions}
      chargeCategoryOptions={chargeCategoryOptions}
    />
  );
};

export default AddLineLevelChargesModal;
