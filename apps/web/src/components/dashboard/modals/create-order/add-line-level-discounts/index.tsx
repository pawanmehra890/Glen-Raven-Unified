import { useEffect, useMemo, useState } from 'react';
import {
  useCommonCodeList,
  useChargeCategoryList,
  useChangeOrder,
  useChargeNameList,
} from '@glen-raven/shared/hooks/orders';
import { buildChangeOrderPayload } from '@glen-raven/shared/utils';
import {
  mockLineLevelItemDetails,
  mockOrderHeaderKey,
  mockOrderLineKey,
} from '@glen-raven/shared/mocks';
import AddChargesModal from '@/components/dashboard/modals/create-order/add-charges';
import { useAuthStore } from '@glen-raven/shared';

type AddLineLevelDiscountsModalProps = {
  open: boolean;
  onClose: () => void;
  /** Called after Apply succeeds (before onClose). Use to e.g. show green dot on Discounts chip. */
  onSaveSuccess?: () => void;
  /** Persist line-level discounts to order store (e.g. setLineDiscountsForOrder). */
  onSave?: (data: {
    discounts: Record<string, unknown>[];
    contactType: string;
    contactDetails: string;
  }) => void;
  /** Initial discounts from order store (e.g. getLineDiscountsForOrder). */
  initialDiscounts?: {
    discounts: Record<string, unknown>[];
    contactType: string;
    contactDetails: string;
  };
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

const AddLineLevelDiscountsModal = ({
  open,
  onClose,
  onSaveSuccess,
  onSave,
  initialDiscounts = { discounts: [], contactType: '', contactDetails: '' },
  orderHeaderKey = mockOrderHeaderKey,
  orderLineKey = mockOrderLineKey,
}: AddLineLevelDiscountsModalProps) => {
  const { loginId, userToken } = useAuthStore.getState();

  // Local state - no zustand temp storage needed
  const [selectedChargeCategory, setSelectedChargeCategory] = useState('');
  const [workingDiscounts, setWorkingDiscounts] = useState<
    Record<string, unknown>[]
  >([]);
  const [contactInfo, setContactInfo] = useState({
    contactType: '',
    contactDetails: '',
  });

  // Initialize working discounts when modal opens or initialDiscounts changes
  useEffect(() => {
    if (open) {
      setWorkingDiscounts(initialDiscounts.discounts);
      setSelectedChargeCategory('');
      setContactInfo({
        contactType: initialDiscounts.contactType,
        contactDetails: initialDiscounts.contactDetails,
      });
    }
  }, [open, initialDiscounts]);

  const { mutateAsync: changeOrderMutateAsync, isSubmitting: isApplying } =
    useChangeOrder('line');

  const {
    mutate: fetchContactTypes,
    data: contactTypeData,
    isSubmitting: isLoadingContactTypes,
  } = useCommonCodeList('line');

  const {
    mutate: fetchChargeNames,
    data: chargeNameData,
    isSubmitting: isLoadingChargeNames,
  } = useChargeNameList('line');

  const {
    mutate: fetchChargeCategories,
    data: chargeCategoryData,
    isSubmitting: isLoadingChargeCategories,
  } = useChargeCategoryList('line');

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

  const itemDetails = mockLineLevelItemDetails;

  const handleApply = async (discounts: any, contactInfo: any) => {
    const payload = buildChangeOrderPayload({
      orderHeaderKey,
      orderLineKey,
      lineCharges: discounts.map((c: any) => ({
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
    // await changeOrderMutateAsync(payload);
    const toStore = discounts.map((c: any) => ({
      id: c.id,
      chargeCategory: c.chargeCategory,
      chargeName: c.chargeName,
      chargeAmount: c.chargeAmount,
      note: c.note,
      highPriority: c.highPriority,
      internal: c.internal,
    }));
    onSave?.({
      discounts: toStore,
      contactType: contactInfo.contactType,
      contactDetails: contactInfo.contactDetails,
    });
    onSaveSuccess?.();
    onClose();
  };

  const initialAddedCharges = useMemo(() => {
    return workingDiscounts.map(toAddedChargeLike);
  }, [workingDiscounts]);

  const handleChargeCategoryChange = (category: string) => {
    setSelectedChargeCategory(category);
  };

  const handleChargeAdded = (charge: {
    id: string;
    chargeCategory: string;
    chargeName: string;
    chargeAmount: string;
    note: string;
    highPriority: boolean;
    internal: boolean;
  }) => {
    setWorkingDiscounts(prev => [...prev, charge]);
    setSelectedChargeCategory(''); // Clear selection after adding
  };

  const handleChargeRemoved = (chargeId: string) => {
    setWorkingDiscounts(prev =>
      prev.filter((charge: Record<string, unknown>) => charge.id !== chargeId)
    );
    setSelectedChargeCategory(''); // Clear selection after removing
  };

  const handleContactInfoChange = (info: {
    contactType: string;
    contactDetails: string;
  }) => {
    setContactInfo(info);
  };

  return (
    <>
      <AddChargesModal
        open={open}
        onClose={onClose}
        title="Add Line Level Discounts"
        type="line-level"
        itemDetails={itemDetails}
        onApply={handleApply}
        initialCharges={initialAddedCharges}
        contactTypeOptions={contactTypeOptions}
        chargeCategoryOptions={chargeCategoryOptions}
        chargeNameOptions={chargeNameOptions}
        onChargeCategoryChange={handleChargeCategoryChange}
        isChargeNameDisabled={!selectedChargeCategory}
        isLoadingContactTypes={isLoadingContactTypes}
        isLoadingChargeCategories={isLoadingChargeCategories}
        isLoadingChargeNames={isLoadingChargeNames}
        onChargeAdded={handleChargeAdded}
        onChargeRemoved={handleChargeRemoved}
        initialContactInfo={contactInfo}
        onContactInfoChange={handleContactInfoChange}
        isApplying={isApplying}
      />
    </>
  );
};

export default AddLineLevelDiscountsModal;
