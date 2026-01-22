// UI Primitives - Headless component logic
// These hooks provide behavior that can be used with any rendering approach

import { useState, useCallback, useMemo, useRef } from 'react';

/**
 * Button primitive hook
 * Provides button state and accessibility props
 */
export interface UseButtonProps {
    disabled?: boolean;
    loading?: boolean;
    onClick?: () => void;
}

export interface UseButtonReturn {
    isPressed: boolean;
    isDisabled: boolean;
    isLoading: boolean;
    buttonProps: {
        disabled: boolean;
        'aria-busy': boolean;
        'aria-disabled': boolean;
        onMouseDown: () => void;
        onMouseUp: () => void;
        onMouseLeave: () => void;
        onClick: () => void;
    };
}

export function useButton(props: UseButtonProps): UseButtonReturn {
    const { disabled = false, loading = false, onClick } = props;
    const [isPressed, setIsPressed] = useState(false);
    
    const isDisabled = disabled || loading;

    const handleMouseDown = useCallback(() => {
        if (!isDisabled) setIsPressed(true);
    }, [isDisabled]);

    const handleMouseUp = useCallback(() => {
        setIsPressed(false);
    }, []);

    const handleClick = useCallback(() => {
        if (!isDisabled && onClick) {
            onClick();
        }
    }, [isDisabled, onClick]);

    return {
        isPressed,
        isDisabled,
        isLoading: loading,
        buttonProps: {
            disabled: isDisabled,
            'aria-busy': loading,
            'aria-disabled': isDisabled,
            onMouseDown: handleMouseDown,
            onMouseUp: handleMouseUp,
            onMouseLeave: handleMouseUp,
            onClick: handleClick,
        },
    };
}

/**
 * Input primitive hook
 * Provides input state management
 */
export interface UseInputProps {
    value?: string;
    defaultValue?: string;
    onChange?: (value: string) => void;
    disabled?: boolean;
    required?: boolean;
}

export interface UseInputReturn {
    value: string;
    inputProps: {
        value: string;
        disabled: boolean;
        required: boolean;
        onChange: (e: { target: { value: string } }) => void;
    };
    setValue: (value: string) => void;
    clear: () => void;
}

export function useInput(props: UseInputProps = {}): UseInputReturn {
    const { 
        value: controlledValue, 
        defaultValue = '', 
        onChange,
        disabled = false,
        required = false,
    } = props;
    
    const [internalValue, setInternalValue] = useState(defaultValue);
    
    const isControlled = controlledValue !== undefined;
    const value = isControlled ? controlledValue : internalValue;

    const handleChange = useCallback((e: { target: { value: string } }) => {
        const newValue = e.target.value;
        if (!isControlled) {
            setInternalValue(newValue);
        }
        onChange?.(newValue);
    }, [isControlled, onChange]);

    const setValue = useCallback((newValue: string) => {
        if (!isControlled) {
            setInternalValue(newValue);
        }
        onChange?.(newValue);
    }, [isControlled, onChange]);

    const clear = useCallback(() => {
        setValue('');
    }, [setValue]);

    return {
        value,
        inputProps: {
            value,
            disabled,
            required,
            onChange: handleChange,
        },
        setValue,
        clear,
    };
}

/**
 * Toggle primitive hook
 * For switches, checkboxes, etc.
 */
export interface UseToggleProps {
    checked?: boolean;
    defaultChecked?: boolean;
    onChange?: (checked: boolean) => void;
    disabled?: boolean;
}

export interface UseToggleReturn {
    isChecked: boolean;
    toggle: () => void;
    setChecked: (checked: boolean) => void;
    toggleProps: {
        'aria-checked': boolean;
        'aria-disabled': boolean;
        role: 'switch';
        onClick: () => void;
    };
}

export function useToggle(props: UseToggleProps = {}): UseToggleReturn {
    const { 
        checked: controlledChecked, 
        defaultChecked = false, 
        onChange,
        disabled = false,
    } = props;
    
    const [internalChecked, setInternalChecked] = useState(defaultChecked);
    
    const isControlled = controlledChecked !== undefined;
    const isChecked = isControlled ? controlledChecked : internalChecked;

    const setChecked = useCallback((newChecked: boolean) => {
        if (!isControlled) {
            setInternalChecked(newChecked);
        }
        onChange?.(newChecked);
    }, [isControlled, onChange]);

    const toggle = useCallback(() => {
        if (!disabled) {
            setChecked(!isChecked);
        }
    }, [disabled, isChecked, setChecked]);

    return {
        isChecked,
        toggle,
        setChecked,
        toggleProps: {
            'aria-checked': isChecked,
            'aria-disabled': disabled,
            role: 'switch',
            onClick: toggle,
        },
    };
}

/**
 * Modal/Dialog primitive hook
 */
export interface UseModalProps {
    isOpen?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (isOpen: boolean) => void;
}

export interface UseModalReturn {
    isOpen: boolean;
    open: () => void;
    close: () => void;
    toggle: () => void;
}

export function useModal(props: UseModalProps = {}): UseModalReturn {
    const { 
        isOpen: controlledOpen, 
        defaultOpen = false, 
        onOpenChange,
    } = props;
    
    const [internalOpen, setInternalOpen] = useState(defaultOpen);
    
    const isControlled = controlledOpen !== undefined;
    const isOpen = isControlled ? controlledOpen : internalOpen;

    const setOpen = useCallback((newOpen: boolean) => {
        if (!isControlled) {
            setInternalOpen(newOpen);
        }
        onOpenChange?.(newOpen);
    }, [isControlled, onOpenChange]);

    return {
        isOpen,
        open: useCallback(() => setOpen(true), [setOpen]),
        close: useCallback(() => setOpen(false), [setOpen]),
        toggle: useCallback(() => setOpen(!isOpen), [setOpen, isOpen]),
    };
}
