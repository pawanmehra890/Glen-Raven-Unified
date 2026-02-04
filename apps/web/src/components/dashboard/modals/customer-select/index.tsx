import { useMemo, useState } from 'react';
import FiltersModal, {
  type FilterField,
} from '@/components/dashboard/modals/filter-modal';
import type { SelectOption } from '@/components/input/select';

export type CustomerContactValue = string;

export interface CustomerSelectContactData {
  customerName: string;
  contacts: SelectOption[];
}

const defaultData: CustomerSelectContactData = {
  customerName: 'Acme Corporation',
  contacts: [
    { value: '1', label: 'John Smith' },
    { value: '2', label: 'Jane Doe' },
  ],
};

type Props = {
  open: boolean;
  onClose: () => void;
  onCancel?: () => void;
  title?: string;
  data?: CustomerSelectContactData;
  value?: CustomerContactValue;
  defaultValue?: CustomerContactValue;
  onAttach?: (contactValue: CustomerContactValue) => void;
};

const CustomerSelectModal = ({
  open,
  onClose,
  onCancel,
  title = 'Select Contact',
  data = defaultData,
  value,
  defaultValue = '',
  onAttach,
}: Props) => {
  const isControlled = value !== undefined;
  const [internal, setInternal] = useState<CustomerContactValue>(defaultValue);

  const selected = isControlled ? (value as string) : internal;

  const canAttach = useMemo(() => Boolean(selected), [selected]);

  const fields: FilterField[] = [
    {
      key: 'customerName',
      label: 'Customer Name',
      type: 'input',
      disabled: false,
      placeholder: '',
    },
    {
      key: 'contactName',
      label: 'Contact Name',
      type: 'select-component',
      placeholder: 'Select',
      options: data.contacts,
      showSearch: false,
      showClear: false,
    },
  ];

  return (
    <FiltersModal
      open={open}
      onClose={onClose}
      onCancel={onCancel}
      title={title}
      maxWidth="max-w-3xl"
      confirmText="Attach"
      cancelText="Cancel"
      // confirmDisabled={!canAttach}
      fields={fields}
      initialValues={{
        customerName: data.customerName,
        contactName: selected,
      }}
      onApply={values => {
        const next = String(values.contactName ?? '');
        if (!isControlled) setInternal(next);
        if (!next) return;
        onAttach?.(next);
        onClose();
      }}
    />
  );
};

export default CustomerSelectModal;
