import Modal from '@/components/dashboard/Modal';
import Select, { SelectOption } from '@/components/input/select';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Badge from '@/components/badge/badge';
import { useEffect, useState } from 'react';

interface CancelItem {
  id: string;
  productName: string;
  productImage: string;
  fulfillmentMethod: string;
  unitPrice: string;
  status: string;
  statusVariant:
    | 'pending'
    | 'shipped'
    | 'delivered'
    | 'cancelled'
    | 'info'
    | 'default';
  hasBeenInvoiced: string;
  availableQty: string;
  quantityToCancel: number;
}

const mockCancelItems: CancelItem[] = [
  {
    id: '1',
    productName: 'Sunbrella® Transcend Upholstery54" Overdraw Neon 87002-0006',
    productImage: 'https://placehold.co/66x69',
    fulfillmentMethod: 'Shipping',
    unitPrice: '$2.00',
    status: 'Pending',
    statusVariant: 'pending',
    hasBeenInvoiced: 'No',
    availableQty: '2.00 Each',
    quantityToCancel: 3,
  },
  {
    id: '2',
    productName: 'Sunbrella® Transcend Upholstery54" Overdraw Neon 87002-0006',
    productImage: 'https://placehold.co/66x69',
    fulfillmentMethod: 'Shipping',
    unitPrice: '$2.00',
    status: 'In Transit',
    statusVariant: 'info',
    hasBeenInvoiced: 'No',
    availableQty: '2.00 Yard',
    quantityToCancel: 3,
  },
];

const reasonCodeOptions: SelectOption[] = [
  { value: 'customer-request', label: 'Customer Request' },
  { value: 'out-of-stock', label: 'Out of Stock' },
  { value: 'damaged', label: 'Damaged' },
  { value: 'other', label: 'Other' },
];

interface CancelItemsTableProps {
  items: CancelItem[];
  selectedItems: string[];
  cancelOption: 'all' | 'specific';
  onToggleItem: (id: string) => void;
  onQuantityChange: (id: string, quantity: number) => void;
}

const CancelItemsTable: React.FC<CancelItemsTableProps> = ({
  items,
  selectedItems,
  cancelOption,
  onToggleItem,
  onQuantityChange,
}) => {
  return (
    <div className="w-full p-4 bg-white rounded-md overflow-x-auto">
      <table className="w-full min-w-[900px]">
        <thead>
          <tr className="border-b border-gray-200">
            <th className="w-12 pb-3 text-left"></th>
            <th className="w-[250px] pb-3 text-left text-gray-500 text-xs font-bold">
              Product
            </th>
            <th className="w-[140px] pb-3 text-center text-gray-500 text-xs font-bold">
              Fulfillment Method
            </th>
            <th className="w-[100px] pb-3 text-center text-gray-500 text-xs font-bold">
              Unit Price
            </th>
            <th className="w-[120px] pb-3 text-center text-gray-500 text-xs font-bold">
              Status
            </th>
            <th className="w-[120px] pb-3 text-center text-gray-500 text-xs font-bold">
              Has been invoiced
            </th>
            <th className="w-[120px] pb-3 text-center text-gray-500 text-xs font-bold">
              Available Qty
            </th>
            <th className="w-[140px] pb-3 text-center text-gray-500 text-xs font-bold">
              Quantity To Cancel
            </th>
          </tr>
        </thead>
        <tbody>
          {items.map(item => (
            <tr key={item.id} className="border-b border-gray-100">
              <td className="py-3">
                <div className="flex items-center justify-center">
                  <Checkbox
                    checked={selectedItems.includes(item.id)}
                    onCheckedChange={() => onToggleItem(item.id)}
                    disabled={cancelOption === 'all'}
                  />
                </div>
              </td>
              <td className="py-3">
                <div className="flex items-center gap-3">
                  <img
                    className="w-16 h-16 rounded-lg shrink-0"
                    src={item.productImage}
                    alt={item.productName}
                  />
                  <span className="text-gray-500 text-xs font-medium">
                    {item.productName}
                  </span>
                </div>
              </td>
              <td className="py-3 text-zinc-600 text-xs font-normal text-center">
                {item.fulfillmentMethod}
              </td>
              <td className="py-3 text-zinc-600 text-xs font-normal text-center">
                {item.unitPrice}
              </td>
              <td className="py-3">
                <div className="flex justify-center">
                  <Badge title={item.status} variant={item.statusVariant} />
                </div>
              </td>
              <td className="py-3 text-zinc-600 text-xs font-normal text-center">
                {item.hasBeenInvoiced}
              </td>
              <td className="py-3 text-zinc-600 text-xs font-normal text-center">
                {item.availableQty}
              </td>
              <td className="py-3">
                <div className="flex justify-center">
                  <Input
                    type="number"
                    value={item.quantityToCancel}
                    onChange={e =>
                      onQuantityChange(item.id, parseInt(e.target.value) || 0)
                    }
                    className="w-20 text-center"
                  />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const ChooseItemsToCancelModal = () => {
  const [open, setOpen] = useState<boolean>(false);
  const [reasonCode, setReasonCode] = useState<string>('');
  const [cancelOption, setCancelOption] = useState<'all' | 'specific'>('all');
  const [items, setItems] = useState<CancelItem[]>(mockCancelItems);
  const [selectedItems, setSelectedItems] = useState<string[]>([]);

  const handleClose = () => {
    setOpen(false);
  };

  const handleCancel = () => {
    setOpen(false);
    console.log('Cancelling choose items to cancel');
  };

  const handleConfirm = () => {
    setOpen(false);
    console.log('Confirming cancellation:', {
      reasonCode,
      cancelOption,
      selectedItems,
      items,
    });
  };

  const handleToggleItem = (id: string) => {
    if (selectedItems.includes(id)) {
      setSelectedItems(selectedItems.filter(itemId => itemId !== id));
    } else {
      setSelectedItems([...selectedItems, id]);
    }
  };

  const handleQuantityChange = (id: string, quantity: number) => {
    setItems(
      items.map(item =>
        item.id === id ? { ...item, quantityToCancel: quantity } : item
      )
    );
  };

  // When cancelOption changes to 'all', select all items
  // When it changes to 'specific', deselect all items
  useEffect(() => {
    if (cancelOption === 'all') {
      setSelectedItems(items.map(item => item.id));
    } else {
      setSelectedItems([]);
    }
  }, [cancelOption, items]);

  return (
    <>
      <Button variant="tertiary" onClick={() => setOpen(true)}>
        Open Choose Items to Cancel Modal
      </Button>
      <Modal
        open={open}
        onClose={handleClose}
        onCancel={handleCancel}
        title={'Choose Items to Cancel'}
        showFooter
        confirmText="Confirm"
        cancelText="Back"
        onConfirm={handleConfirm}
        maxWidth="max-w-5xl"
      >
        <div className="flex flex-col gap-4 w-full">
          {/* Top section - Reason Code and Cancel Options */}
          <div className="p-4 bg-white rounded-md grid grid-cols-12 gap-5">
            <div className="col-span-5 flex flex-col gap-1">
              <Label htmlFor="reason-code">
                Reason Code{' '}
                <span className="text-destructive-foreground">*</span>
              </Label>
              <Select
                options={reasonCodeOptions}
                value={reasonCode}
                onChange={v => setReasonCode(v)}
                placeholder="Select"
              />
            </div>
            <div className="col-span-7 flex flex-col gap-1.5">
              <Label>Choose an Option</Label>
              <div className="flex items-center gap-4 mt-1">
                <label className="flex items-center gap-2 cursor-pointer">
                  <div className="flex items-center justify-center">
                    <input
                      type="radio"
                      name="cancel-option"
                      checked={cancelOption === 'all'}
                      onChange={() => setCancelOption('all')}
                      className="w-4 h-4 cursor-pointer"
                      style={{ accentColor: 'var(--tertiary)' }}
                    />
                  </div>
                  <span className="text-zinc-800 text-base font-normal leading-6">
                    Select all available lines to cancel
                  </span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <div className="flex items-center justify-center">
                    <input
                      type="radio"
                      name="cancel-option"
                      checked={cancelOption === 'specific'}
                      onChange={() => setCancelOption('specific')}
                      className="w-4 h-4 cursor-pointer"
                      style={{ accentColor: 'var(--tertiary)' }}
                    />
                  </div>
                  <span className="text-zinc-800 text-base font-normal leading-6">
                    Select specific lines to cancel
                  </span>
                </label>
              </div>
            </div>
          </div>

          {/* Items table */}
          <CancelItemsTable
            items={items}
            selectedItems={selectedItems}
            cancelOption={cancelOption}
            onToggleItem={handleToggleItem}
            onQuantityChange={handleQuantityChange}
          />
        </div>
      </Modal>
    </>
  );
};

export default ChooseItemsToCancelModal;
