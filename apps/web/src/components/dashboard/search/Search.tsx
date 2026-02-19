import React, { useState } from 'react';
import { SearchIcon } from '@/assets/icons';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
interface SearchProps {
  placeholder?: string;
  defaultValue?: string;
  /** Controlled: when provided with onChange, input is controlled by parent */
  value?: string;
  onSearch?: (value: string) => void;
  onChange?: (value: string) => void;
  title?: string;
  /** If true, shows search button inside input box on left using absolute positioning */
  buttonInside?: boolean;
  /** Min length (trimmed) required to enable search button and submit. When set, button is disabled until length >= minLength. */
  minLength?: number;
}

const Search = ({
  placeholder = '',
  defaultValue = '',
  value: controlledValue,
  onSearch,
  onChange,
  title = '',
  buttonInside = false,
  minLength,
}: SearchProps) => {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const isControlled = controlledValue !== undefined;
  const value = isControlled ? controlledValue : internalValue;
  const trimmed = value.trim();
  const canSubmit =
    trimmed.length > 0 &&
    (minLength == null || trimmed.length >= minLength);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    if (!isControlled) setInternalValue(newValue);
    onChange?.(newValue);
  };

  return (
    <div className="w-full">
      {title && (
        <h3 className="text-lg font-bold leading-7 text-grey-600 mb-3">
          {title}
        </h3>
      )}
      <form
        onSubmit={e => {
          e.preventDefault();
          if (canSubmit) onSearch?.(value);
        }}
        className={buttonInside ? 'relative' : 'flex items-center gap-3'}
      >
        {buttonInside && (
          <Button
            type="submit"
            aria-label="Search"
            variant="tertiary"
            disabled={!canSubmit}
            className="absolute left-[5px] top-1/2 -translate-y-1/2 h-10 w-14 flex items-center justify-center shrink-0 z-10"
          >
            <SearchIcon width={32} height={32} />
          </Button>
        )}
        <Input
          type="text"
          value={value}
          onChange={handleInputChange}
          placeholder={placeholder}
          className={buttonInside ? 'h-12 pl-20' : 'flex-1 h-12'}
          autoComplete="off"
        />
        {!buttonInside && (
          <Button
            type="submit"
            aria-label="Search"
            variant="tertiary"
            disabled={!canSubmit}
            className="h-12 w-16 flex items-center justify-center shrink-0"
          >
            <SearchIcon width={32} height={32} />
          </Button>
        )}
      </form>
    </div>
  );
};
export default Search;
