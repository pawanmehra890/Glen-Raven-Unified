import { renderHook, act } from '@testing-library/react';
import { useButton, useInput, useToggle, useModal } from '../index';

describe('useButton', () => {
    it('should initialize with default values', () => {
        const { result } = renderHook(() => useButton({}));
        
        expect(result.current.isPressed).toBe(false);
        expect(result.current.isDisabled).toBe(false);
        expect(result.current.isLoading).toBe(false);
    });

    it('should handle disabled state', () => {
        const { result } = renderHook(() => useButton({ disabled: true }));
        
        expect(result.current.isDisabled).toBe(true);
        expect(result.current.buttonProps.disabled).toBe(true);
    });

    it('should handle loading state', () => {
        const { result } = renderHook(() => useButton({ loading: true }));
        
        expect(result.current.isLoading).toBe(true);
        expect(result.current.isDisabled).toBe(true);
        expect(result.current.buttonProps['aria-busy']).toBe(true);
    });

    it('should call onClick when not disabled', () => {
        const onClick = jest.fn();
        const { result } = renderHook(() => useButton({ onClick }));
        
        act(() => {
            result.current.buttonProps.onClick();
        });
        
        expect(onClick).toHaveBeenCalledTimes(1);
    });

    it('should not call onClick when disabled', () => {
        const onClick = jest.fn();
        const { result } = renderHook(() => useButton({ onClick, disabled: true }));
        
        act(() => {
            result.current.buttonProps.onClick();
        });
        
        expect(onClick).not.toHaveBeenCalled();
    });
});

describe('useInput', () => {
    it('should initialize with default value', () => {
        const { result } = renderHook(() => useInput({ defaultValue: 'test' }));
        
        expect(result.current.value).toBe('test');
    });

    it('should update value on change', () => {
        const { result } = renderHook(() => useInput());
        
        act(() => {
            result.current.inputProps.onChange({ target: { value: 'new value' } });
        });
        
        expect(result.current.value).toBe('new value');
    });

    it('should clear value', () => {
        const { result } = renderHook(() => useInput({ defaultValue: 'test' }));
        
        act(() => {
            result.current.clear();
        });
        
        expect(result.current.value).toBe('');
    });

    it('should handle controlled value', () => {
        const onChange = jest.fn();
        const { result, rerender } = renderHook(
            ({ value }) => useInput({ value, onChange }),
            { initialProps: { value: 'controlled' } }
        );
        
        expect(result.current.value).toBe('controlled');
        
        rerender({ value: 'updated' });
        expect(result.current.value).toBe('updated');
    });
});

describe('useToggle', () => {
    it('should initialize as false by default', () => {
        const { result } = renderHook(() => useToggle());
        
        expect(result.current.isChecked).toBe(false);
    });

    it('should initialize with defaultChecked', () => {
        const { result } = renderHook(() => useToggle({ defaultChecked: true }));
        
        expect(result.current.isChecked).toBe(true);
    });

    it('should toggle value', () => {
        const { result } = renderHook(() => useToggle());
        
        expect(result.current.isChecked).toBe(false);
        
        act(() => {
            result.current.toggle();
        });
        
        expect(result.current.isChecked).toBe(true);
        
        act(() => {
            result.current.toggle();
        });
        
        expect(result.current.isChecked).toBe(false);
    });

    it('should call onChange when toggled', () => {
        const onChange = jest.fn();
        const { result } = renderHook(() => useToggle({ onChange }));
        
        act(() => {
            result.current.toggle();
        });
        
        expect(onChange).toHaveBeenCalledWith(true);
    });

    it('should have correct aria attributes', () => {
        const { result } = renderHook(() => useToggle());
        
        expect(result.current.toggleProps.role).toBe('switch');
        expect(result.current.toggleProps['aria-checked']).toBe(false);
    });
});

describe('useModal', () => {
    it('should initialize as closed by default', () => {
        const { result } = renderHook(() => useModal());
        
        expect(result.current.isOpen).toBe(false);
    });

    it('should initialize with defaultOpen', () => {
        const { result } = renderHook(() => useModal({ defaultOpen: true }));
        
        expect(result.current.isOpen).toBe(true);
    });

    it('should open modal', () => {
        const { result } = renderHook(() => useModal());
        
        act(() => {
            result.current.open();
        });
        
        expect(result.current.isOpen).toBe(true);
    });

    it('should close modal', () => {
        const { result } = renderHook(() => useModal({ defaultOpen: true }));
        
        act(() => {
            result.current.close();
        });
        
        expect(result.current.isOpen).toBe(false);
    });

    it('should toggle modal', () => {
        const { result } = renderHook(() => useModal());
        
        act(() => {
            result.current.toggle();
        });
        
        expect(result.current.isOpen).toBe(true);
        
        act(() => {
            result.current.toggle();
        });
        
        expect(result.current.isOpen).toBe(false);
    });

    it('should call onOpenChange', () => {
        const onOpenChange = jest.fn();
        const { result } = renderHook(() => useModal({ onOpenChange }));
        
        act(() => {
            result.current.open();
        });
        
        expect(onOpenChange).toHaveBeenCalledWith(true);
    });
});
