import React, { useMemo, useState } from 'react';
import { ChevronDownIcon } from '@/assets/icons';
import { cn } from '@/lib/utils';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';

export type FulfillmentMethodValue = 'shipping' | 'pickup' | 'dropship';

export interface FulfillmentMethodOption {
  value: FulfillmentMethodValue;
  title: string;
  description: string;
}

export interface FulfillmentMethodData {
  label: string;
  options: FulfillmentMethodOption[];
}

export const defaultFulfillmentMethodData: FulfillmentMethodData = {
  label: 'Update Fulfillment Method',
  options: [
    {
      value: 'shipping',
      title: 'Shipping',
      description: 'Ship directly to the customer’s saved address',
    },
    {
      value: 'pickup',
      title: 'Pickup',
      description: 'Customer will pickup from a local store',
    },
    {
      value: 'dropship',
      title: 'Request Dropship from Vendor',
      description: 'Ship directly from vendor to customer',
    },
  ],
};

export interface FulfillMethodProps {
  data?: FulfillmentMethodData;
  value?: FulfillmentMethodValue;
  defaultValue?: FulfillmentMethodValue;
  onChange?: (value: FulfillmentMethodValue) => void;
  className?: string;
}

const FulfillMethod: React.FC<FulfillMethodProps> = ({
  data = defaultFulfillmentMethodData,
  value,
  defaultValue = 'shipping',
  onChange,
  className,
}) => {
  const isControlled = value !== undefined;
  const [uncontrolledValue, setUncontrolledValue] =
    useState<FulfillmentMethodValue>(defaultValue);

  const selected = isControlled ? value : uncontrolledValue;
  const selectedLabel = useMemo(() => {
    const match = data.options.find(o => o.value === selected);
    return match?.title ?? selected;
  }, [data.options, selected]);

  const setSelected = (next: FulfillmentMethodValue) => {
    if (!isControlled) setUncontrolledValue(next);
    onChange?.(next);
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          type="button"
          className={cn(
            'inline-flex items-center gap-1 text-[12px] font-semibold text-tertiary hover:text-tertiary/90 transition-colors',
            className
          )}
        >
          <p className="text-[12px] text-gray">{data.label}</p>
          <span className="text-[12px] text-input-placeholder">
            {selectedLabel}
          </span>
          <ChevronDownIcon
            width={6}
            height={6}
            color="var(--color-input-placeholder)"
          />
        </button>
      </PopoverTrigger>
      <PopoverContent
        align="end"
        alignOffset={20}
        sideOffset={8}
        className={cn(
          'w-[360px] rounded-lg border bg-white p-3 shadow-[0_0_2px_rgba(0,0,0,0.12),0_2px_13.1px_rgba(0,0,0,0.14)]'
        )}
      >
        <div role="radiogroup" aria-label="Fulfillment method">
          <div className="flex flex-col gap-2">
            {data.options.map(opt => {
              const isSelected = selected === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => setSelected(opt.value)}
                  className={cn(
                    'w-full flex items-center justify-between gap-3 rounded-lg border px-4 py-3 text-left transition-colors',
                    isSelected
                      ? 'border-tertiary bg-white'
                      : 'border-input-border bg-white hover:bg-gray-50/70'
                  )}
                >
                  <div className="min-w-0">
                    <p className="text-[13px] font-medium text-input-tex">
                      {opt.title}
                    </p>
                    <p className="text-[12px] text-[#6B7280] mt-0.5">
                      {opt.description}
                    </p>
                  </div>
                  <span
                    className={cn(
                      'shrink-0 inline-flex h-4 w-4 items-center justify-center rounded-full border',
                      isSelected ? 'border-tertiary' : 'border-[#D1D5DB]'
                    )}
                    aria-hidden
                  >
                    {isSelected ? (
                      <span className="h-2 w-2 rounded-full bg-tertiary" />
                    ) : null}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default FulfillMethod;
