import React, { useState } from 'react';
import { SearchIcon } from '@/assets/icons';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
interface SearchProps {
  placeholder?: string;
  defaultValue?: string;
  onSearch?: (value: string) => void;
  onChange?: (value: string) => void;
  title?: string;
}

const Search = ({
  placeholder = '',
  defaultValue = '',
  onSearch,
  onChange,
  title = '',
}: SearchProps) => {
  const [value, setValue] = useState(defaultValue);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setValue(newValue);
    onChange?.(newValue);
  };

  return (
    <div className="w-full">
      <h3 className="text-lg font-bold leading-7 text-grey-600 mb-3">
        {title}
      </h3>
      <form
        onSubmit={e => {
          e.preventDefault();
          onSearch?.(value);
        }}
        className="flex items-center gap-3"
      >
        <Input
          type="text"
          value={value}
          onChange={handleInputChange}
          placeholder={placeholder}
          className="flex-1 h-12"
        />
        <Button
          type="submit"
          aria-label="Search"
          variant="tertiary"
          className="h-12 w-16 flex items-center justify-center shrink-0"
        >
          <SearchIcon className="size-6" />
        </Button>
      </form>
    </div>
  );
};
export default Search;
