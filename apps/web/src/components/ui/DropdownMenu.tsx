import React from 'react';
import { ChevronDownIcon } from '@/assets/icons';
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from '@/components/ui/popover';
import { cn } from '@/lib/utils';

export type DropdownOption = {
  label: string;
  value: string;
  onClick?: () => void;
};

export type DropdownMenuProps = {
  trigger: React.ReactNode;
  options?: DropdownOption[];
  onOptionClick?: (option: DropdownOption) => void;
  align?: 'start' | 'end' | 'center';
  className?: string;
  contentClassName?: string;
  showChevron?: boolean;
  /** Section header shown above the list (e.g. "Details") */
  sectionTitle?: string;
  /** Width of the dropdown panel in px (e.g. 332). Default 280 */
  contentWidth?: number;
  /** 'labelValue' = label on top, value below (Details). 'valueLabel' = value on top, label below (Notes: note text then date) */
  optionLayout?: 'labelValue' | 'valueLabel';
};

export default function DropdownMenu({
  trigger,
  options,
  onOptionClick,
  align = 'start',
  className,
  contentClassName,
  showChevron = true,
  sectionTitle,
  contentWidth = 280,
  optionLayout = 'labelValue',
}: DropdownMenuProps) {
  if (!options || options.length === 0) {
    return <>{trigger}</>;
  }

  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          className={cn(
            'flex items-center gap-1 text-sm text-gray-600 hover:text-gray-900 transition-colors',
            className
          )}
        >
          {trigger}
          {showChevron && (
            <ChevronDownIcon width={8} height={8} color="#6B7280" />
          )}
        </button>
      </PopoverTrigger>
      <PopoverContent
        align={align}
        style={{ width: contentWidth }}
        className={cn(
          'rounded-lg border-0 bg-white p-4 text-left shadow-[0_0_2px_rgba(0,0,0,0.12),0_2px_13.1px_rgba(0,0,0,0.14)]',
          contentClassName
        )}
      >
        {sectionTitle && (
          <p className="text-[10px] text-[#64748B] font-normal mb-3">
            {sectionTitle}
          </p>
        )}
        <div className="flex flex-col gap-3">
          {options.map((option, index) => {
            const isClickable = option.onClick ?? onOptionClick;
            const isValueLabel = optionLayout === 'valueLabel';
            const content = isValueLabel ? (
              <>
                {option.value ? (
                  <span className="block text-[12px] font-semibold text-[#1F2937]">
                    {option.value}
                  </span>
                ) : null}
                {option.label ? (
                  <span className="block text-[11px] text-[#71717A] font-normal mt-0.5">
                    {option.label}
                  </span>
                ) : null}
              </>
            ) : (
              <>
                <span className="block text-[12px] text-[#3F3F46] font-normal">
                  {option.label}
                </span>
                <span className="block text-[12px] font-semibold text-[#1F2937] mt-0.5">
                  {option.value}
                </span>
              </>
            );
            if (isClickable) {
              return (
                <button
                  key={option.value || index}
                  type="button"
                  onClick={() => {
                    onOptionClick?.(option);
                    option.onClick?.();
                  }}
                  className="w-full text-left rounded-md transition-colors hover:bg-gray-50/80 text-tertiary-foreground -mx-1 px-1 py-0.5"
                >
                  {content}
                </button>
              );
            }
            return <div key={option.value || index}>{content}</div>;
          })}
        </div>
      </PopoverContent>
    </Popover>
  );
}
