import { useEffect, useMemo, useState } from 'react';
import {
  useCommonCodeList,
  useChargeCategoryList,
  useChangeOrder,
  useChargeNameList,
} from '@glen-raven/shared/hooks/orders';
import AddChargesModal from '@/components/dashboard/modals/create-order/add-charges';
import { useAuthStore } from '@glen-raven/shared';

type AddHeaderLevelDiscountsModalProps = {
  open: boolean;
  onClose: () => void;
  /** Called after Apply succeeds (before onClose). Use to e.g. show green dot on Discounts chip. */
  onSaveSuccess?: () => void;
  /** Persist header-level discounts to order store (e.g. setHeaderDiscountsForOrder). */
  onSave?: (data: {
    discounts: Record<string, unknown>;
    contactType: string;
    contactDetails: string;
  }) => void;
  /** Initial discount from order store (e.g. getHeaderDiscountsForOrder) - single object. */
  initialDiscounts?: {
    discounts: Record<string, unknown>;
    contactType: string;
    contactDetails: string;
  };
  orderHeaderKey?: string;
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

export type AddHeaderLevelDiscountsModalPropsAlt = {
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
  onSaveSuccess,
  onSave,
  initialDiscounts = { discounts: {}, contactType: '', contactDetails: '' },
  orderHeaderKey: _orderHeaderKey,
}: AddHeaderLevelDiscountsModalProps) => {
  const { loginId, userToken } = useAuthStore.getState();

  // Local state for charge name fetch (category drives API call)
  const [selectedChargeCategory, setSelectedChargeCategory] = useState('');

  // Initialize selected category when modal opens (so charge names load for stored discount)
  useEffect(() => {
    if (open) {
      const storedCategory =
        (initialDiscounts.discounts?.chargeCategory as string) ?? '';
      setSelectedChargeCategory(storedCategory);
    }
  }, [open, initialDiscounts]);

  const { isSubmitting: isApplying } = useChangeOrder('header');

  const {
    mutate: fetchContactTypes,
    data: contactTypeData,
    isSubmitting: isLoadingContactTypes,
  } = useCommonCodeList('header');

  const {
    mutate: fetchChargeNames,
    data: chargeNameData,
    isSubmitting: isLoadingChargeNames,
  } = useChargeNameList('header');

  const {
    mutate: fetchChargeCategories,
    data: chargeCategoryData,
    isSubmitting: isLoadingChargeCategories,
  } = useChargeCategoryList('header');

  const contactTypeOptions = useMemo(() => {
    const list = contactTypeData?.API?.Output?.CommonCodeList?.CommonCode ?? [];

    return list.map(item => ({
      value: item.CodeValue,
      label: item.CodeShortDescription,
    }));
  }, [contactTypeData]);

  const chargeCategoryOptions = useMemo(() => {
    const list =
      chargeCategoryData?.API?.Output?.ChargeCategoryList?.ChargeCategory ?? [];

    return list.map(item => ({
      value: item.ChargeCategory,
      label: item.ChargeCategory,
    }));
  }, [chargeCategoryData]);

  const chargeNameOptions = useMemo(() => {
    const list = chargeNameData?.API?.Output?.ChargeNameList?.ChargeName ?? [];

    return list.map(item => ({
      value: item.ChargeName,
      label: item.ChargeName,
    }));
  }, [chargeNameData]);

  useEffect(() => {
    if (open) {
      fetchChargeCategories({
        CallingOrganizationCode: '',
        DisplayLocalizedFieldInLocale: 'en_US_EST',
        DocumentType: '',
        IgnoreOrdering: 'Y',
        MaximumRecords: '5000',
        IsDiscount: 'Y',
        loginid: loginId!,
        token: userToken!,
      });
    }
  }, [open]);

  useEffect(() => {
    if (open) {
      fetchContactTypes({
        CodeType: 'CONTACT_TYPE',
        DisplayLocalizedFieldInLocale: 'en_US_EST',
        IgnoreOrdering: 'Y',
        OrderBy: {
          Attribute: { Desc: 'N', Name: 'CodeShortDescription' },
        },
        loginid: loginId!,
        token: userToken!,
      });
    }
  }, [open]);

  useEffect(() => {
    if (open && selectedChargeCategory) {
      fetchChargeNames({
        CallingOrganizationCode: 'TV',
        ChargeCategory: selectedChargeCategory,
        DocumentType: '0001',
        loginid: loginId!,
        token: userToken!,
      });
    }
  }, [open, selectedChargeCategory]);

  const handleApply = async (discounts: any, contactInfo: any) => {
    // For header-level, discounts is an array with single item
    const discount = discounts[0];
    onSave?.({
      discounts: discount,
      contactType: contactInfo.contactType,
      contactDetails: contactInfo.contactDetails,
    });
    onSaveSuccess?.();
    onClose();
  };

  // Convert single discount object to array format for AddChargesModal
  const initialAddedCharges = useMemo(() => {
    if (
      !initialDiscounts.discounts ||
      Object.keys(initialDiscounts.discounts).length === 0
    ) {
      return [];
    }
    return [toAddedChargeLike(initialDiscounts.discounts)];
  }, [initialDiscounts.discounts]);

  return (
    <>
      <AddChargesModal
        open={open}
        onClose={onClose}
        title="Add Header Level Discounts"
        type="header-level"
        onApply={handleApply}
        initialCharges={initialAddedCharges}
        contactTypeOptions={contactTypeOptions}
        chargeCategoryOptions={chargeCategoryOptions}
        chargeNameOptions={chargeNameOptions}
        onChargeCategoryChange={category => setSelectedChargeCategory(category)}
        isChargeNameDisabled={!selectedChargeCategory}
        isLoadingContactTypes={isLoadingContactTypes}
        isLoadingChargeCategories={isLoadingChargeCategories}
        isLoadingChargeNames={isLoadingChargeNames}
        initialContactInfo={{
          contactType: initialDiscounts.contactType ?? '',
          contactDetails: initialDiscounts.contactDetails ?? '',
        }}
        isApplying={isApplying}
      />
    </>
  );
};

export default AddHeaderLevelDiscountsModal;
