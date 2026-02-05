import React, { useState, useEffect, useRef } from 'react';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandList,
} from '@/components/ui/command';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import Search from '@/components/dashboard/search/Search';

export type SearchItem = {
  id?: string | number;
  [key: string]: any;
};

type Props<T extends SearchItem> = {
  items: T[];
  CardComponent: React.ComponentType<{
    item: T;
    onClick?: (item: T) => void;
    searchQuery?: string;
  }>;
  onSelect: (item: T) => void;
  filterFn: (item: T, searchQuery: string) => boolean;
  placeholder?: string;
  title?: string;
  emptyMessage?: string;
  groupHeading?: string;
  /** Optional fixed width for the popover content (px). If not provided, uses trigger width. */
  contentWidth?: number;
  /** If true, shows search button inside input box on left. Default false. */
  buttonInside?: boolean;
};

const SearchCommand = <T extends SearchItem>({
  items,
  CardComponent,
  onSelect,
  filterFn,
  placeholder = 'Search...',
  title = 'Search',
  emptyMessage = 'Start typing to search...',
  groupHeading = 'Suggested',
  contentWidth,
  buttonInside = false,
}: Props<T>) => {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [filtered, setFiltered] = useState<T[]>([]);
  const [width, setWidth] = useState(0);
  const triggerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (search.trim()) {
      const results = items.filter(item => filterFn(item, search));
      setFiltered(results);
      setOpen(results.length > 0);
    } else {
      setFiltered([]);
      setOpen(false);
    }
  }, [search, items, filterFn]);

  useEffect(() => {
    if (triggerRef.current) {
      // Subtract search button width (64px) and gap (12px)
      setWidth(triggerRef.current.offsetWidth - 76);
    }

    const handleResize = () => {
      if (triggerRef.current) {
        // Subtract search button width (64px) and gap (12px)
        setWidth(triggerRef.current.offsetWidth - 76);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild onClick={e => e.preventDefault()}>
        <div ref={triggerRef} className="w-full">
          <Search
            placeholder={placeholder}
            defaultValue={search}
            title={title}
            onChange={value => setSearch(value)}
            onSearch={value => {
              console.log('Search submitted:', value);
            }}
            buttonInside={buttonInside}
          />
        </div>
      </PopoverTrigger>
      <PopoverContent
        className="p-0 border-0! shadow-lg bg-background"
        style={{ width: `${contentWidth || width}px` }}
        align="start"
        onOpenAutoFocus={e => e.preventDefault()}
      >
        <Command className="rounded-lg">
          <CommandList className="max-h-100">
            <CommandEmpty>
              {search ? `No results found.` : emptyMessage}
            </CommandEmpty>
            {filtered.length > 0 && (
              <CommandGroup
                heading={groupHeading}
                className="p-3 text-[12px] font-medium text-muted-text"
              >
                {filtered.map((item, index) => (
                  <CommandItem
                    key={item.id}
                    value={item.id?.toString()}
                    onSelect={() => {
                      onSelect(item);
                      setOpen(false);
                      setSearch('');
                    }}
                    className={`cursor-pointer rounded-none ${
                      index < filtered.length - 1
                        ? 'border-b border-border'
                        : ''
                    }`}
                  >
                    <div className="w-full py-2">
                      <CardComponent
                        item={item}
                        onClick={() => {}}
                        searchQuery={search}
                      />
                    </div>
                  </CommandItem>
                ))}
              </CommandGroup>
            )}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
};
export default SearchCommand;
