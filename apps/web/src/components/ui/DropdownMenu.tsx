import React from "react";
import { ChevronDown } from "lucide-react";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { cn } from "@/lib/utils";

export type DropdownOption = {
    label: string;
    value: string;
    onClick?: () => void;
};

export type DropdownMenuProps = {
    trigger: React.ReactNode;
    options?: DropdownOption[];
    onOptionClick?: (option: DropdownOption) => void;
    align?: "start" | "end" | "center";
    className?: string;
    contentClassName?: string;
    showChevron?: boolean;
    /** Section header shown above the list (e.g. "Details") */
    sectionTitle?: string;
};

export default function DropdownMenu({
    trigger,
    options,
    onOptionClick,
    align = "start",
    className,
    contentClassName,
    showChevron = true,
    sectionTitle,
}: DropdownMenuProps) {
    if (!options || options.length === 0) {
        return <>{trigger}</>;
    }

    return (
        <Popover>
            <PopoverTrigger asChild>
                <button
                    className={cn(
                        "flex items-center gap-1 text-sm text-gray-600 hover:text-gray-900 transition-colors",
                        className
                    )}
                >
                    {trigger}
                    {showChevron && <ChevronDown className="w-4 h-4" />}
                </button>
            </PopoverTrigger>
            <PopoverContent
                align={align}
                className={cn(
                    "w-[280px] rounded-lg border-0 bg-white p-4 text-left shadow-[0_4px_6px_-1px_rgba(0,0,0,0.08),0_2px_4px_-2px_rgba(0,0,0,0.06)]",
                    contentClassName
                )}
            >
                {sectionTitle && (
                    <p className="text-sm text-[#6B7280] font-normal mb-3">
                        {sectionTitle}
                    </p>
                )}
                <div className="flex flex-col gap-3">
                    {options.map((option, index) => {
                        const isClickable = option.onClick ?? onOptionClick;
                        const content = (
                            <>
                                <span className="block text-sm text-[#374151] font-normal">
                                    {option.label}
                                </span>
                                <span className="block text-sm font-semibold text-[#1F2937] mt-0.5">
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
                                    className="w-full text-left rounded-md transition-colors hover:bg-gray-50/80 -mx-1 px-1 py-0.5"
                                >
                                    {content}
                                </button>
                            );
                        }
                        return (
                            <div key={option.value || index}>
                                {content}
                            </div>
                        );
                    })}
                </div>
            </PopoverContent>
        </Popover>
    );
}
