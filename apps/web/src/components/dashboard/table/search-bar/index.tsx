import React from 'react';
import { cn } from '@/lib/utils';
import { Search, X, Check, Trash2 } from 'lucide-react';
import {
  RefreshIcon,
  PaperPlaneIcon,
  SettingsIcon,
  UploadArrowIcon,
} from '@/assets/icons';

export type SearchBarCustomButton = {
  key: string;
  title?: string;
  icon?: React.ReactNode;
  show?: boolean;
  className?: string;
  onClick?: () => void;
  showBorder?: boolean;
};

export type SearchBarProps = {
  placeholder?: string;
  widthClass?: string; // e.g. 'sm:w-80 lg:w-96'
  value?: string;
  defaultValue?: string;
  onChange?: (val: string) => void;
  showRefresh?: boolean;
  showFilter?: boolean;
  showSettings?: boolean;
  showExport?: boolean;
  exportLabel?: string;
  onRefresh?: () => void;
  onFilter?: () => void;
  onSettings?: () => void;
  onExport?: () => void;
  customButtons?: SearchBarCustomButton[];
  filtersApplied?: boolean;
  /** When true, shows red dot on filter icon. Defaults to filtersApplied. Pass hasFilterFieldsApplied to show dot only when filter fields (not search) are applied. */
  filterFieldsApplied?: boolean;
  onClearSearch?: () => void;
  onSaveSearch?: () => void;
  onUpdateSearch?: () => void;
  onDeleteSearch?: () => void;
  activeSearchId?: string | null;
  showUpdateButton?: boolean;
  showBorder?: boolean;
  searchValue?: string; // Immediate search value (not debounced) - used to prevent button flash when clearing
};

const IconButton: React.FC<
  {
    title?: string;
    className?: string;
  } & React.ButtonHTMLAttributes<HTMLButtonElement>
> = ({ children, title, className, ...props }) => {
  const defaultClasses =
    'inline-flex items-center justify-center rounded-[6px] cursor-pointer';
  const baseClasses = className
    ? `${defaultClasses} ${className}`
    : `${defaultClasses} h-9 w-9 bg-white border border-[#E4E4E7]`;

  return (
    <button type="button" title={title} className={baseClasses} {...props}>
      {children}
    </button>
  );
};

const SearchBar: React.FC<SearchBarProps> = ({
  placeholder = 'Search',
  widthClass = 'sm:w-80 lg:w-96',
  value,
  defaultValue,
  onChange,
  showRefresh = true,
  showFilter = true,
  showSettings = true,
  showExport = true,
  exportLabel = 'Export',
  onRefresh,
  onFilter,
  onSettings,
  onExport,
  customButtons = [],
  filtersApplied = false,
  filterFieldsApplied,
  onClearSearch,
  onSaveSearch,
  onUpdateSearch,
  onDeleteSearch,
  activeSearchId,
  showUpdateButton = false,
  showBorder = true,
  searchValue: _immediateSearchValue,
}) => {
  const isControlled = typeof value !== 'undefined';
  const [internal, setInternal] = React.useState(defaultValue ?? '');

  React.useEffect(() => {
    if (!isControlled && typeof defaultValue !== 'undefined')
      setInternal(defaultValue);
  }, [defaultValue, isControlled]);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    if (!isControlled) setInternal(e.target.value);
    onChange?.(e.target.value);
  }

  const inputValue = isControlled ? (value as string) : internal;

  return (
    <div
      className={cn(
        'w-full bg-white px-3 py-2 flex items-center justify-between',
        showBorder && 'border-b border-[#E5E6F0]'
      )}
    >
      <div className={`flex-none w-full ${widthClass} pr-3`}>
        <div className="relative">
          <input
            placeholder={placeholder}
            value={inputValue}
            onChange={handleChange}
            className="w-full h-9 pl-3 pr-10 rounded-[6px] border border-gray-200 bg-gray-100 text-sm placeholder-gray-400 focus:outline-tertiary"
          />
          <span className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-900">
            <Search className="h-4 w-4 text-gray-900" />
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2 w-full justify-end">
        <div className="flex items-center gap-2 flex-wrap">
          {showRefresh && (
            <IconButton
              title="Refresh"
              aria-label="refresh"
              onClick={onRefresh}
            >
              <RefreshIcon width={15} height={17} />
            </IconButton>
          )}

          {showFilter && (
            <div className="relative">
              <IconButton
                title="Filter"
                aria-label="filter"
                onClick={onFilter}
                className={`h-9 w-9 rounded-[6px] ${
                  (filterFieldsApplied ?? filtersApplied)
                    ? 'bg-gray-100'
                    : 'bg-white'
                } border border-[#E4E4E7]`}
              >
                <PaperPlaneIcon width={15} height={17} />
              </IconButton>
              {(filterFieldsApplied ?? filtersApplied) && (
                <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-[#C50F1F] ring-2 ring-white" />
              )}
            </div>
          )}

          {showSettings && (
            <IconButton
              title="Settings"
              aria-label="settings"
              onClick={onSettings}
            >
              <SettingsIcon width={15} height={17} />
            </IconButton>
          )}

          {customButtons
            ?.filter(b => b.show !== false)
            .map(b => (
              <IconButton
                key={b.key}
                title={b.title}
                className={b.className}
                onClick={b.onClick}
              >
                {b.icon}
              </IconButton>
            ))}

          {filtersApplied && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClearSearch}
                title="Clear Search"
                className="inline-flex items-center gap-2 px-2 xl:px-3 h-9 rounded-[6px] border border-[#C50F1F] bg-[#C50F1F1A] text-[#B91C1C] text-sm cursor-pointer"
              >
                <X className="h-4 w-4 text-[#B91C1C] border border-[#B91C1C] rounded-[2px] p-0.5 shrink-0" />
                <span className="hidden xl:inline">Clear Search</span>
              </button>

              {/* Show Update button when active search is modified, otherwise show Save New Search */}
              {activeSearchId && showUpdateButton ? (
                <button
                  type="button"
                  onClick={onUpdateSearch}
                  title="Update Search"
                  className="inline-flex items-center gap-2 px-2 xl:px-3 h-9 rounded-[6px] border border-[#15803D] bg-[#15803D1A] text-[#15803D] text-sm cursor-pointer"
                >
                  <Check className="h-4 w-4 text-[#15803D] shrink-0" />
                  <span className="hidden xl:inline">Update Search</span>
                </button>
              ) : !activeSearchId && onSaveSearch && filtersApplied ? (
                <button
                  type="button"
                  onClick={onSaveSearch}
                  title="Save New Search"
                  className="inline-flex items-center gap-2 px-2 xl:px-3 h-9 rounded-[6px] border border-[#15803D] bg-[#15803D1A] text-[#15803D] text-sm cursor-pointer"
                >
                  <Check className="h-4 w-4 text-[#15803D] shrink-0" />
                  <span className="hidden xl:inline">Save New Search</span>
                </button>
              ) : null}

              {activeSearchId && onDeleteSearch && (
                <button
                  type="button"
                  onClick={onDeleteSearch}
                  title="Delete Search"
                  className="inline-flex items-center gap-2 px-2 xl:px-3 h-9 rounded-[6px] border border-[#C50F1F] bg-[#C50F1F1A] text-[#B91C1C] text-sm cursor-pointer"
                >
                  <Trash2 className="h-4 w-4 text-[#B91C1C] shrink-0" />
                  <span className="hidden xl:inline">Delete Search</span>
                </button>
              )}
            </div>
          )}
        </div>

        {showExport && (
          <div className="flex-shrink-0">
            <button
              type="button"
              onClick={onExport}
              className="inline-flex items-center gap-2 px-4 h-9 rounded-md bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 cursor-pointer"
            >
              <UploadArrowIcon />
              <span>{exportLabel}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchBar;
