import { useEffect, useRef, useState } from 'react';
import Modal from '@/components/dashboard/Modal';
type Props = {
  open: boolean;
  onClose: () => void;
  onSave: (filterName: string) => void;
  onCancel?: () => void;
  title?: string;
  initialName?: string;
  isDuplicateName?: (name: string) => boolean;
};

const SaveFiltersModal = ({
  open,
  onClose,
  onSave,
  onCancel,
  title = 'Save Filter',
  initialName,
  isDuplicateName,
}: Props) => {
  const [filterName, setFilterName] = useState('');
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setFilterName(initialName || '');
      setError(null);
      // Focus input after modal opens
      setTimeout(() => inputRef.current?.focus(), 0);
    }
  }, [open, initialName]);

  function handleSave() {
    const trimmedName = filterName.trim();
    
    if (!trimmedName) {
      setError('Search name is required');
      return;
    }

    if (isDuplicateName && isDuplicateName(trimmedName)) {
      setError('A saved search with this name already exists');
      return;
    }

    setError(null);
    onSave(trimmedName);
      setFilterName('');
  }

  function handleNameChange(value: string) {
    setFilterName(value);
    // Clear error when user starts typing
    if (error) {
      setError(null);
    }
  }

  const content = (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">
        Name Saved Search
      </label>
      <input
        ref={inputRef}
        type="text"
        value={filterName}
        onChange={e => handleNameChange(e.target.value)}
        placeholder="Type"
        onKeyDown={e => {
          if (e.key === 'Enter' && filterName.trim()) {
            handleSave();
          }
        }}
        className={`mt-1 block w-full rounded-sm border ${
          error ? 'border-red-500' : 'border-input-border'
        } bg-primary-foreground py-2 px-3 text-sm text-foreground-default placeholder-subtle-foreground focus:outline-none focus:ring-1 ${
          error ? 'focus:ring-red-500' : 'focus:ring-blue-500'
        }`}
      />
      {error && (
        <p className="text-sm text-red-600 mt-1">{error}</p>
      )}
    </div>
  );

  return (
    <Modal
      open={open}
      onClose={onClose}
      onCancel={onCancel}
      title={title}
      showFooter
      confirmText="Save"
      cancelText="Cancel"
      confirmDisabled={!filterName.trim()}
      onConfirm={handleSave}
    >
      {content}
    </Modal>
  );
};

export default SaveFiltersModal;
