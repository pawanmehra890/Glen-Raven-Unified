import { cn } from '@/lib/utils';
import React, { useRef, useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { SavedSearch } from '@glen-raven/shared';

interface ISearchTabProps {
  label: string;
  isActive?: boolean;
  onClick?: () => void;
  onDelete?: () => void;
  onEdit?: () => void;
}

interface IArrowButtonProps {
  onClick?: () => void;
  disabled?: boolean;
  'aria-label': string;
  children: React.ReactNode;
}

interface ISavedSearchesProps {
  title: string;
  savedSearches: SavedSearch[];
  activeSearchId?: string;
  onLoadSearch?: (searchId: string) => void;
  onDeleteSearch?: (searchId: string) => void;
  onEditSearch?: (searchId: string) => void;
  onAllOrdersClick?: () => void;
}

const SearchTab: React.FC<ISearchTabProps> = ({
  label,
  isActive = false,
  onClick,
  onDelete,
  onEdit,
}) => {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={onClick}
        onContextMenu={e => {
          e.preventDefault();
          setShowMenu(true);
        }}
        className={cn(
          'h-10 px-4 py-0.5 rounded flex flex-col justify-center items-start gap-1.5 shrink-0 cursor-pointer transition-colors',
          isActive
            ? 'bg-white outline-2 -outline-offset-2 outline-tertiary'
            : 'bg-gray-50 outline-1 -outline-offset-1 outline-gray-200 hover:bg-gray-100'
        )}
      >
        <p
          className={cn(
            'justify-center text-xs whitespace-nowrap',
            isActive ? 'text-tertiary font-bold' : 'text-zinc-500 font-normal'
          )}
        >
          {label}
        </p>
      </button>
      {showMenu && (onDelete || onEdit) && (
        <>
          <div
            className="fixed inset-0 z-10"
            onClick={() => setShowMenu(false)}
          />
          <div className="absolute top-full left-0 mt-1 bg-white rounded-md shadow-lg border border-gray-200 z-20 min-w-[120px]">
            {onEdit && (
              <button
                onClick={() => {
                  onEdit();
                  setShowMenu(false);
                }}
                className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-t-md"
              >
                Edit
              </button>
            )}
            {onDelete && (
              <button
                onClick={() => {
                  onDelete();
                  setShowMenu(false);
                }}
                className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-50 rounded-b-md"
              >
                Delete
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
};

const ArrowButton: React.FC<IArrowButtonProps> = ({
  onClick,
  disabled = false,
  'aria-label': ariaLabel,
  children,
}) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={cn(
        'p-2 flex justify-center items-center shrink-0 cursor-pointer transition-colors rounded hover:bg-gray-100',
        disabled && 'opacity-30 cursor-not-allowed'
      )}
    >
      {children}
    </button>
  );
};

const SavedSearches: React.FC<ISavedSearchesProps> = ({
  title,
  savedSearches,
  activeSearchId,
  onLoadSearch,
  onDeleteSearch,
  onEditSearch,
  onAllOrdersClick,
}) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const checkScrollability = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } =
        scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 1);
    }
  };

  useEffect(() => {
    checkScrollability();
    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener('scroll', checkScrollability);
      // Check on resize
      const resizeObserver = new ResizeObserver(checkScrollability);
      resizeObserver.observe(container);

      return () => {
        container.removeEventListener('scroll', checkScrollability);
        resizeObserver.disconnect();
      };
    }
  }, [savedSearches]);

  const handleScroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 300;
      const newScrollLeft =
        scrollContainerRef.current.scrollLeft +
        (direction === 'right' ? scrollAmount : -scrollAmount);

      scrollContainerRef.current.scrollTo({
        left: newScrollLeft,
        behavior: 'smooth',
      });
    }
  };

  const showArrows = canScrollLeft || canScrollRight;

  return (
    <div className="h-20 p-4 bg-white rounded-md flex justify-between items-center gap-1 overflow-hidden">
      {/* Active Search */}
      <SearchTab 
        label={title} 
        isActive={!activeSearchId}
        onClick={onAllOrdersClick}
      />

      {/* Divider */}
      {savedSearches.length > 0 && (
        <div
          className={cn(
            'w-0.5 h-12 bg-neutral-400/10 shrink-0',
            showArrows ? 'ml-2' : 'mx-2'
          )}
        />
      )}

      {/* Left Arrow */}
      {showArrows && (
        <ArrowButton
          onClick={() => handleScroll('left')}
          disabled={!canScrollLeft}
          aria-label="Scroll left"
        >
          <ChevronLeft className="w-5 h-5 text-gray-600" />
        </ArrowButton>
      )}

      {/* Scrollable Saved Searches */}
      <div
        ref={scrollContainerRef}
        className="flex-1 flex gap-2 overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
      >
        {savedSearches.map(search => (
          <SearchTab
            key={search.id}
            label={search.name}
            isActive={activeSearchId === search.id}
            onClick={() => onLoadSearch?.(search.id)}
            onDelete={
              onDeleteSearch ? () => onDeleteSearch(search.id) : undefined
            }
            onEdit={onEditSearch ? () => onEditSearch(search.id) : undefined}
          />
        ))}
      </div>

      {/* Right Arrow */}
      {showArrows && (
        <ArrowButton
          onClick={() => handleScroll('right')}
          disabled={!canScrollRight}
          aria-label="Scroll right"
        >
          <ChevronRight className="w-5 h-5 text-gray-600" />
        </ArrowButton>
      )}
    </div>
  );
};

export default SavedSearches;
