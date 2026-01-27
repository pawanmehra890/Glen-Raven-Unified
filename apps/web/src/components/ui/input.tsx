import * as React from "react";

import { cn } from "@/lib/utils";

interface InputProps extends React.ComponentProps<"input"> {
    icon?: React.ReactNode;
    iconPosition?: "left" | "right";
    showIcon?: boolean;
    onIconClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
    (
        {
            className,
            type,
            icon,
            iconPosition = "right",
            showIcon = true,
            onIconClick,
            ...props
        },
        ref,
    ) => {
        return (
            <div className="relative w-full">
                <input
                    type={type}
                    className={cn(
                        "flex h-9 w-full rounded-md border border-input-border bg-transparent px-3 py-1 text-base text-input-text transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-input-placeholder focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
                        icon && showIcon && iconPosition === "left" && "pl-10",
                        icon && showIcon && iconPosition === "right" && "pr-10",
                        className,
                    )}
                    ref={ref}
                    {...props}
                />
                {icon && showIcon && (
                    <button
                        type="button"
                        onClick={onIconClick}
                        className={cn(
                            "absolute top-1/2 -translate-y-1/2 opacity-90 w-5 h-5 flex items-center justify-center",
                            onIconClick
                                ? "cursor-pointer pointer-events-auto hover:opacity-100 transition-opacity"
                                : "pointer-events-none",
                            iconPosition === "left" ? "left-3" : "right-3",
                        )}
                    >
                        {icon}
                    </button>
                )}
            </div>
        );
    },
);
Input.displayName = "Input";

export { Input };
