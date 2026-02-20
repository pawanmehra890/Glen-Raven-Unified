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
  /** Controlled: pass value and onChange to drive search from parent (e.g. for API hooks) */
  value?: string;
  onChange?: (value: string) => void;
  /** Called when user presses Enter or clicks search icon. Use to e.g. open tab with search term. */
  onSearchSubmit?: (value: string) => void;
  /** Min length (trimmed) required to enable search button. When set, button is disabled until user types at least this many characters. */
  minLength?: number;
  /** Optional footer: show a "View more" link when there are results. onClick is called when the link is clicked (e.g. open a tab). */
  viewMore?: { label: string; onClick: () => void };
  /** When false, popover stays closed (so only the search that was triggered can open its popover). */
  isActive?: boolean;
  /** When true, show "Searching..." in the popover. */
  isLoading?: boolean;
  /** When true with search text, popover can open to show searching or no results. */
  meetsMinChars?: boolean;
};

const SearchCommand = <T extends SearchItem>({
  items,
  CardComponent,
  onSelect,
  filterFn,
  placeholder = 'Search...',
  title,
  emptyMessage = 'Start typing to search...',
  groupHeading = '',
  contentWidth,
  buttonInside = false,
  value: controlledValue,
  onChange: controlledOnChange,
  onSearchSubmit,
  minLength,
  viewMore,
  isActive = true,
  isLoading = false,
  meetsMinChars = true,
}: Props<T>) => {
  const [open, setOpen] = useState(false);
  const [internalSearch, setInternalSearch] = useState('');
  const isControlled = controlledValue !== undefined;
  const search = isControlled ? controlledValue : internalSearch;
  const setSearch = isControlled
    ? (controlledOnChange ?? (() => {}))
    : setInternalSearch;

  const [filtered, setFiltered] = useState<T[]>([]);
  const [width, setWidth] = useState(0);
  const triggerRef = useRef<HTMLDivElement>(null);

  const canOpenPopover = isActive && !!search.trim() && meetsMinChars;
  const showResults = filtered.length > 0;

  useEffect(() => {
    if (search.trim()) {
      const results = items.filter(item => filterFn(item, search));
      setFiltered(results);
      setOpen(canOpenPopover);
    } else {
      setFiltered([]);
      setOpen(false);
    }
  }, [search, items, filterFn, canOpenPopover]);

  useEffect(() => {
    if (!isActive) setOpen(false);
  }, [isActive]);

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
      <PopoverTrigger
        asChild
        onClick={e => {
          const target = e.target as HTMLElement;
          if (target.closest('button[type="submit"]')) return;
          e.preventDefault();
        }}
      >
        <div ref={triggerRef} className="w-full">
          <Search
            placeholder={placeholder}
            value={search}
            title={title}
            onChange={value => setSearch(value)}
            onSearch={value => {
              onSearchSubmit?.(value);
              setOpen(false);
            }}
            buttonInside={buttonInside}
            minLength={minLength}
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
            {isLoading ? (
              <div className="p-4 text-sm text-muted-foreground text-center">
                Searching...
              </div>
            ) : !showResults ? (
              <CommandEmpty>
                {search.trim() ? 'No results found.' : emptyMessage}
              </CommandEmpty>
            ) : null}
            {showResults && (
              <>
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
                {viewMore && (
                  <div className="border-t border-border px-3 py-2 flex justify-center">
                    <button
                      type="button"
                      onClick={() => {
                        viewMore.onClick();
                        setOpen(false);
                      }}
                      className="text-sm font-medium text-blue-600 hover:text-blue-700 hover:underline cursor-pointer"
                    >
                      {viewMore.label}
                    </button>
                  </div>
                )}
              </>
            )}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
};
export default SearchCommand;
