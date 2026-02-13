import React, { useState, useRef, useEffect } from 'react';
import Badge, { type BadgeVariant } from '@/components/badge/badge';
import DropdownMenu, {
  type DropdownOption,
} from '@/components/ui/DropdownMenu';
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from '@/components/ui/popover';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { UserCalendarIcon, ChevronDownIcon, ForwardIcon } from '@/assets/icons';
export type CustomerTag = {
  label: string;
  variant?: BadgeVariant;
};

export interface OrderHeaderLeftProps {
  customerName: string;
  customerTags?: CustomerTag[];
  poNumber?: string;
  paymentTerms?: string;
  contactDetails?: DropdownOption[];
  customerNotes?: DropdownOption[];
  changeContact?: DropdownOption[];
  onContactDetailsClick?: (option: DropdownOption) => void;
  onCustomerNotesClick?: (option: DropdownOption) => void;
  onChangeContact?: (option: DropdownOption) => void;
  /** Called when user clicks the arrow icon on an additional note input – add the note text to the list */
  onAddCustomerNote?: (label: string) => void;
  className?: string;
  /** Optional custom icon for the avatar; defaults to calendar icon */
  icon?: React.ReactNode;
  /** Optional custom background color for avatar circle (e.g. '#FDF2E9') */
  iconBg?: string;
}

const OrderUserInfo: React.FC<OrderHeaderLeftProps> = ({
  customerName,
  customerTags = [],
  poNumber,
  paymentTerms,
  contactDetails,
  customerNotes,
  changeContact,
  onContactDetailsClick,
  onCustomerNotesClick,
  onChangeContact,
  onAddCustomerNote,
  className,
  icon,
  iconBg,
}) => {
  const avatarIcon = icon ?? <UserCalendarIcon color="#4F6BED" />;
  const [additionalInputs, setAdditionalInputs] = useState<
    { id: string; value: string }[]
  >([]);
  const inputValuesRef = useRef<Record<string, string>>({});
  useEffect(() => {
    inputValuesRef.current = additionalInputs.reduce(
      (acc, { id, value }) => {
        acc[id] = value;
        return acc;
      },
      {} as Record<string, string>
    );
  }, [additionalInputs]);
  {
    console.log(customerNotes, 'customerNotes');
  }

  return (
    <div className={cn('flex-1 flex items-start gap-4 ', className)}>
      <div
        className="shrink-0 w-[60px] h-[60px] rounded-full flex items-center justify-center"
        style={{ backgroundColor: iconBg ?? '#4F6BED1A' }}
      >
        {avatarIcon}
      </div>

      <div className="flex-1 flex flex-col gap-2">
        <div className="flex items-center gap-2 flex-wrap mb-3">
          <h2 className="text-[18px] font-semibold text-gray-900">
            {customerName}
          </h2>
          {customerTags.map((tag, index) => (
            <Badge
              className="py-[6.5px] px-[7.5px]"
              key={index}
              title={tag.label}
              variant={tag.variant || 'default'}
            />
          ))}
          {changeContact && changeContact.length > 0 && (
            <DropdownMenu
              trigger={
                <span className="text-[12px] font-semibold">
                  Change Contact
                </span>
              }
              options={changeContact}
              onOptionClick={onChangeContact}
            />
          )}
        </div>

        <div className="flex items-start gap-6 flex-wrap">
          {poNumber && (
            <div className="flex flex-col">
              <span className="text-[12px] font-semibold text-gray-700 mb-1">
                PO Number
              </span>
              <span className="text-[12px] text-[#71717A]">{poNumber}</span>
            </div>
          )}
          {paymentTerms && (
            <div className="flex flex-col">
              <span className="text-[12px] font-semibold text-gray-700 mb-1">
                Payment Terms
              </span>
              <span className="text-[12px] text-[#71717A]">{paymentTerms}</span>
            </div>
          )}
          {contactDetails && contactDetails.length > 0 && (
            <DropdownMenu
              trigger={
                <span className="text-[12px] font-semibold">
                  Contact Details
                </span>
              }
              contentWidth={332}
              sectionTitle="Details"
              options={contactDetails}
              onOptionClick={onContactDetailsClick}
              className="justify-end"
            />
          )}

          {customerNotes && customerNotes.length > 0 && (
            <Popover>
              <PopoverTrigger asChild>
                <button
                  type="button"
                  className="flex items-center gap-1 text-[12px] font-semibold text-gray-600 hover:text-gray-900"
                >
                  Customer Notes
                  <ChevronDownIcon width={8} height={8} color="#6B7280" />
                </button>
              </PopoverTrigger>
              <PopoverContent
                align="start"
                sideOffset={4}
                className="w-[500px] rounded-lg border-0 bg-white p-4 text-left shadow-[0_0_2px_rgba(0,0,0,0.12),0_2px_13.1px_rgba(0,0,0,0.14)]"
              >
                <p className="text-[10px] text-[#64748B] font-normal mb-3">
                  Notes
                </p>

                <div className="flex flex-col gap-3">
                  {customerNotes
                    .filter(option => option.value)
                    .map((option, index) => (
                      <div
                        key={`note-${index}-${option.value}-${String(option.label).slice(0, 30)}`}
                        className="space-y-1"
                        onClick={() => onCustomerNotesClick?.(option)}
                      >
                        {/* Main note text – label is the note content, value is the date */}
                        <p className="text-[12px] text-[#3F3F46]/700">
                          {option.label}
                        </p>
                        {/* Date / meta */}
                        {option.value && (
                          <p className="text-[11px] text-[#64748B]">
                            {option.value}
                          </p>
                        )}
                      </div>
                    ))}
                </div>

                {/* Additional input boxes - only show after clicking Add More */}
                {additionalInputs.map(({ id, value }) => (
                  <div key={id} className="mt-4">
                    <Input
                      type="text"
                      placeholder="Type a note, then click the arrow to add"
                      value={value}
                      onChange={e => {
                        const next = e.target.value;
                        setAdditionalInputs(prev =>
                          prev.map(item =>
                            item.id === id ? { ...item, value: next } : item
                          )
                        );
                      }}
                      className="h-9 text-[12px] text-[#111827] placeholder:text-[#9CA3AF]"
                      icon={
                        <ForwardIcon width={20} height={20} color="#2E7CF6" />
                      }
                      iconPosition="right"
                      showIcon
                      onIconClick={e => {
                        e.preventDefault();
                        e.stopPropagation();
                        const currentValue = (
                          inputValuesRef.current[id] ?? value
                        ).trim();
                        if (currentValue && onAddCustomerNote) {
                          onAddCustomerNote(currentValue);
                          setAdditionalInputs(prev =>
                            prev.filter(item => item.id !== id)
                          );
                        }
                      }}
                    />
                  </div>
                ))}

                {/* + Add More link (if present in options) */}
                {customerNotes.find(
                  option => !option.value && option.label
                ) && (
                  <button
                    type="button"
                    onClick={() => {
                      setAdditionalInputs(prev => [
                        ...prev,
                        { id: `input-${Date.now()}`, value: '' },
                      ]);

                      // Also call the original onClick if provided
                      const addMore = customerNotes.find(
                        option => !option.value && option.onClick
                      );
                      if (addMore) {
                        addMore.onClick?.();
                        onCustomerNotesClick?.(addMore);
                      }
                    }}
                    className="mt-3 text-[12px] font-semibold text-tertiary hover:underline"
                  >
                    {customerNotes.find(option => !option.value && option.label)
                      ?.label || '+ Add More'}
                  </button>
                )}
              </PopoverContent>
            </Popover>
          )}
        </div>
      </div>
    </div>
  );
};

export default OrderUserInfo;
