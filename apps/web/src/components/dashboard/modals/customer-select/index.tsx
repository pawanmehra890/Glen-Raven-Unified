import { useState, useEffect } from 'react';
import Modal from '@/components/dashboard/Modal';
import Select from '@/components/input/select';
import type { SelectOption } from '@/components/input/select';
import { Input } from '@/components/ui/input';
import { useTabsStore, useBreadcrumbStore } from '@glen-raven/shared';
import { getTabContent } from '@/utils/tabContentMap';

export type CustomerContactValue = string;

export interface CustomerSelectContactData {
  customerName: string;
  contacts: SelectOption[];
}

const defaultData: CustomerSelectContactData = {
  customerName: 'Acme Corporation',
  contacts: [
    { value: 'Anya Sharma', label: 'Anya Sharma' },
    { value: 'John Smith', label: 'John Smith' },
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
  const { activeTabId, updateTabContent, addTab } = useTabsStore();
  const setBreadcrumb = useBreadcrumbStore(s => s.setBreadcrumb);
  const isControlled = value !== undefined;
  const [customerName, setCustomerName] = useState(data.customerName);
  const [contactName, setContactName] = useState<CustomerContactValue>(
    isControlled ? (value as string) : defaultValue
  );

  useEffect(() => {
    if (open) {
      setCustomerName(data.customerName);
      setContactName(isControlled ? (value as string) : defaultValue);
    }
  }, [
    open,
    data.customerName,
    data.contacts,
    isControlled,
    value,
    defaultValue,
  ]);

  const selected = isControlled ? (value as string) : contactName;

  function handleAttach() {
    const next = String(selected ?? '').trim();
    if (!next) return;
    if (!isControlled) setContactName(next);

    const draftOrderId = Date.now().toString().slice(-7);
    const tabTitle = `Draft Order ID #${draftOrderId}`;
    const content = getTabContent('product-search-cart');

    const tabId = activeTabId || `draft-order-${draftOrderId}`;
    const finalTabId = activeTabId;

    const breadcrumb = [
      { label: 'Home', tabId: null },
      { label: 'Customers', tabId: null },
      // Company level → isi tab pe BusinessDetails content dikhana hai
      {
        label: customerName,
        tabId: finalTabId,
        contentKey: 'business-details',
      },
      // Contact level → isi tab pe BusinessContact content dikhana hai
      { label: next, tabId: finalTabId, contentKey: 'business-contact' },
      // Last level → Create Order (product-search-cart)
      {
        label: 'Create Order',
        tabId: finalTabId,
        contentKey: 'product-search-cart',
      },
    ];
    if (content) {
      setBreadcrumb(breadcrumb);
      if (activeTabId) {
        updateTabContent(activeTabId, content, tabTitle, breadcrumb);
      } else {
        addTab({
          id: tabId,
          title: tabTitle,
          content,
          breadcrumb,
        });
      }
    }
    onAttach?.(next);
    onClose();
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      onCancel={onCancel}
      title={title}
      maxWidth="max-w-3xl"
      showFooter
      confirmText="Attach"
      cancelText="Cancel"
      onConfirm={handleAttach}
      confirmDisabled={!selected?.trim()}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="block text-sm font-medium text-destructive-text-color">
            Customer Name
          </label>
          <Input
            value={customerName}
            onChange={e => setCustomerName(e.target.value)}
            placeholder="Customer Name"
            className="w-full"
          />
        </div>
        <div className="space-y-2">
          <label className="block text-sm font-medium text-destructive-text-color">
            Contact Name
          </label>
          <Select
            options={data.contacts}
            value={selected}
            onChange={v => {
              if (!isControlled) setContactName(v ?? '');
            }}
            placeholder="Select"
            showSearch={false}
            showClear={false}
          />
        </div>
      </div>
    </Modal>
  );
};

export default CustomerSelectModal;
