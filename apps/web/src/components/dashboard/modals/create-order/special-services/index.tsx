import { useEffect, useMemo, useState } from 'react';
import {
  useSpecialServicesList,
  useChangeOrder,
} from '@glen-raven/shared/hooks/orders';
import { buildChangeOrderSpecialServicesPayload } from '@glen-raven/shared/utils';
import { mockOrderHeaderKey } from '@glen-raven/shared/mocks';
import Modal from '@/components/dashboard/Modal';
import Select from '@/components/input/select';
import { Label } from '@/components/ui/label';
import { useAuthStore } from '@glen-raven/shared';

const SPECIAL_SERVICES_PAYLOAD = { IgnoreOrdering: 'Y' } as const;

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
  orderHeaderKey = mockOrderHeaderKey,
  onSaveSuccess,
  onSave,
  initialData = {},
}: SpecialServicesModalBaseProps) => {
  const [selectedServiceCode, setSelectedServiceCode] = useState('');

  const { mutate: fetchSpecialServices, data } = useSpecialServicesList({
    onError: error => console.error('Failed to load special services:', error),
  });

  const {
    mutateAsync: changeOrderMutateAsync,
    isSubmitting: isChangeOrderSubmitting,
  } = useChangeOrder('header', {
    onError: error => console.error('Change order failed:', error),
  });

  const specialServicesOptions = useMemo(() => {
    const list = data?.SpecialServices;
    if (!list) return [];
    return list.map(item => ({
      value: item.SpecialServicesCode,
      label: item.SpecialServicesDescription,
    }));
  }, [data]);

  useEffect(() => {
    if (open) {
      fetchSpecialServices(SPECIAL_SERVICES_PAYLOAD);
    }
  }, [open, fetchSpecialServices]);

  useEffect(() => {
    if (open && initialData?.specialServicesCode != null) {
      setSelectedServiceCode(String(initialData.specialServicesCode));
    }
  }, [open, initialData?.specialServicesCode]);

  const handleApply = async () => {
    if (!selectedServiceCode || isChangeOrderSubmitting) return;
    const { loginId, userToken } = useAuthStore.getState();
    const payload = buildChangeOrderSpecialServicesPayload({
      orderHeaderKey,
      specialServices: [
        { action: 'CREATE', specialServicesCode: selectedServiceCode },
      ],
      loginid: loginId!,
      token: userToken!,
    });
    await changeOrderMutateAsync(payload);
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
      confirmDisabled={!selectedServiceCode || isChangeOrderSubmitting}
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
          placeholder="Select option"
          showSearch
        />
      </div>
    </Modal>
  );
};

export default SpecialServicesModalBase;
