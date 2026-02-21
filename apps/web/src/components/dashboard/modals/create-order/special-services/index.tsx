import { useEffect, useMemo, useState } from 'react';
import {
  useSpecialServicesList,
  useChangeOrder,
} from '@glen-raven/shared/hooks/orders';
import { buildChangeOrderSpecialServicesPayload } from '@glen-raven/shared/utils';
import Modal from '@/components/dashboard/Modal';
import Select from '@/components/input/select';
import { Label } from '@/components/ui/label';
import { useAuthStore } from '@glen-raven/shared';

export type SpecialServicesModalBaseProps = {
  open: boolean;
  onClose: () => void;
  /** When provided, Apply will use this order; otherwise mock key is used for demo */
  orderHeaderKey?: string;
  /** Called after Apply succeeds (before onClose). Use to e.g. show "Added" on the task. */
  onSaveSuccess?: () => void;
  /** Persist to order store (e.g. setHeaderSpecialServicesForOrder). */
  onSave?: (data: Record<string, unknown>) => void;
  /** Initial data from order store (e.g. getHeaderSpecialServicesForOrder). */
  initialData?: Record<string, unknown>;
};

const SpecialServicesModalBase = ({
  open,
  onClose,
  orderHeaderKey,
  onSaveSuccess,
  onSave,
  initialData = {},
}: SpecialServicesModalBaseProps) => {
  const { loginId, userToken } = useAuthStore.getState();
  const [selectedServiceCode, setSelectedServiceCode] = useState('');

  const {
    mutate: fetchSpecialServices,
    data: specialServicesData,
    isSubmitting: isLoadingSpecialServices,
  } = useSpecialServicesList();

  const {
    mutateAsync: changeOrderMutateAsync,
    isSubmitting: isChangeOrderSubmitting,
  } = useChangeOrder('header', {
    onError: error => console.error('Change order failed:', error),
  });

  const specialServicesOptions = useMemo(() => {
    const list =
      specialServicesData?.API?.Output?.SpecialServicesList?.SpecialServices ??
      [];

    return list.map(item => ({
      value: item.SpecialServicesCode,
      label: item.SpecialServicesDescription,
    }));
  }, [specialServicesData]);

  useEffect(() => {
    if (open) {
      fetchSpecialServices({
        IgnoreOrdering: 'Y',
        loginid: loginId!,
        token: userToken!,
      });
    }
  }, [open]);

  useEffect(() => {
    if (open && initialData?.specialServicesCode != null) {
      setSelectedServiceCode(String(initialData.specialServicesCode));
    }
  }, [open, initialData?.specialServicesCode]);

  const handleApply = async () => {
    if (!selectedServiceCode || isChangeOrderSubmitting) return;
    const { loginId, userToken } = useAuthStore.getState();
    const payload = buildChangeOrderSpecialServicesPayload({
      orderHeaderKey: orderHeaderKey || '',
      specialServices: [
        { action: 'CREATE', specialServicesCode: selectedServiceCode },
      ],
      loginid: loginId!,
      token: userToken!,
    });
    // await changeOrderMutateAsync(payload);
    onSave?.({ specialServicesCode: selectedServiceCode });
    setSelectedServiceCode('');
    onSaveSuccess?.();
    onClose();
  };

  const onCancel = () => onClose();

  return (
    <Modal
      open={open}
      onClose={onClose}
      onCancel={onCancel}
      title="Special Services"
      showFooter
      confirmText="Apply"
      cancelText="Cancel"
      onConfirm={handleApply}
      confirmDisabled={
        !selectedServiceCode ||
        isChangeOrderSubmitting ||
        isLoadingSpecialServices
      }
      maxWidth="max-w-md"
    >
      <div className="space-y-2">
        <Label htmlFor="special-service" className="block">
          Special Service <span className="text-destructive-foreground">*</span>
        </Label>
        <Select
          options={specialServicesOptions}
          value={selectedServiceCode}
          onChange={setSelectedServiceCode}
          placeholder={
            isLoadingSpecialServices ? 'Loading...' : 'Select option'
          }
          showSearch
          disabled={isLoadingSpecialServices}
        />
      </div>
    </Modal>
  );
};

export default SpecialServicesModalBase;
