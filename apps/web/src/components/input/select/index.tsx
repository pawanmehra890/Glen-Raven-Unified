import { useState, useEffect } from 'react';
import { ChevronDown, X, Search } from 'lucide-react';
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from '@/components/ui/popover';
import { cn } from '@/lib/utils';

export type SelectOption = {
  value: string;
  label: string;
};

export type SelectProps = {
  label?: string;
  placeholder?: string;
  options: SelectOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  showSearch?: boolean;
  disabled?: boolean;
  className?: string;
  maxHeight?: string;
  showClear?: boolean;
};

const Select = ({
  label,
  placeholder = 'Select option',
  options,
  value,
  defaultValue = '',
  onChange,
  showSearch = true,
  disabled = false,
  className = '',
  maxHeight = 'max-h-64',
  showClear = true,
}: SelectProps) => {
  const isControlled = typeof value !== 'undefined';
  const [internal, setInternal] = useState(defaultValue);
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');

  const selected = isControlled ? (value as string) : internal;

  useEffect(() => {
    if (!isControlled && defaultValue !== internal) {
      setInternal(defaultValue);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [defaultValue, isControlled]);

  function handleChange(optionValue: string) {
    if (!isControlled) setInternal(optionValue);
    onChange?.(optionValue);
    setOpen(false);
    setSearch('');
  }

  function handleClear(e: React.MouseEvent) {
    e.stopPropagation();
    if (!isControlled) setInternal('');
    onChange?.('');
  }

  const filteredOptions = options.filter(o =>
    (o.label ?? '').toLowerCase().includes((search ?? '').toLowerCase())
  );

  const selectedLabel = options.find(o => o.value === selected)?.label;

  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}
        </label>
      )}

      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <button
            type="button"
            disabled={disabled}
            className={cn([
              'flex items-center justify-between px-3 py-2 text-sm hover:border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-500 disabled:text-gray-400 disabled:cursor-not-allowed w-full bg-white border border-[#E0E0E0] rounded-sm disabled:bg-gray-50',
              className ?? '',
            ])}
          >
            <span
              className={selectedLabel ? 'text-[#242424]' : 'text-[#707070]'}
            >
              {selectedLabel || placeholder}
            </span>
            <div className="flex items-center gap-2">
              {selectedLabel && showClear && (
                <span
                  role="button"
                  tabIndex={0}
                  onClick={e => {
                    e.stopPropagation();
                    handleClear(e as any);
                  }}
                  onKeyDown={e => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      e.stopPropagation();
                      handleClear(e as any);
                    }
                  }}
                  className="hover:text-gray-600"
                >
                  <X className="h-4 w-4" />
                </span>
              )}
              <ChevronDown
                className={`h-4 w-4 text-[#616161] transition-transform ${
                  open ? 'rotate-180' : ''
                }`}
              />
            </div>
          </button>
        </PopoverTrigger>

        <PopoverContent
          className="p-0 w-(--radix-popover-trigger-width)"
          align="start"
          sideOffset={4}
          onOpenAutoFocus={e => e.preventDefault()}
        >
          <div className="bg-white border border-[#E0E0E0] rounded-md shadow-lg">
            {showSearch && (
              <div className="p-2 border-b border-gray-100">
                <div className="relative">
                  <Search className="absolute left-2 top-2.5 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search"
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    className="w-full pl-8 pr-8 py-2 text-sm border border-[#E0E0E0] rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
                    onClick={e => e.stopPropagation()}
                  />
                  {search && (
                    <button
                      type="button"
                      onClick={() => setSearch('')}
                      className="absolute right-2 top-2.5 text-gray-400 hover:text-gray-600"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
            )}

            <div className={`overflow-y-auto ${maxHeight}`}>
              {filteredOptions.length > 0 ? (
                filteredOptions.map(option => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => handleChange(option.value)}
                    className={`w-full text-left px-3 py-2 text-sm hover:bg-gray-50 ${
                      selected === option.value
                        ? 'bg-blue-50 text-blue-600 font-medium'
                        : 'text-gray-700'
                    }`}
                  >
                    {option.label}
                  </button>
                ))
              ) : (
                <div className="px-3 py-8 text-center text-sm text-gray-500">
                  No options found
                </div>
              )}
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
};
export default Select;
