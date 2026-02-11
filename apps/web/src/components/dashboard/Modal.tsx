import type { ReactNode } from 'react';
import { useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { SpinnerIcon } from '@/assets/icons';

type Props = {
  open: boolean;
  onClose: () => void;
  onCancel?: () => void;
  title?: string;
  children: ReactNode;
  maxWidth?: string; // e.g. "max-w-3xl", "max-w-md", "max-w-2xl"
  showFooter?: boolean;
  cancelText?: string;
  confirmText?: string;
  onConfirm?: () => void;
  confirmDisabled?: boolean;
  confirmLoading?: boolean;
};

export default function Modal({
  open,
  onClose,
  onCancel,
  title,
  children,
  maxWidth = 'max-w-3xl',
  showFooter = false,
  cancelText = 'Cancel',
  confirmText = 'Apply',
  onConfirm,
  confirmDisabled = false,
  confirmLoading = false,
}: Props) {
  const prevOpenRef = useRef(open);

  useEffect(() => {
    prevOpenRef.current = open;
  }, [open]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        handleCancel();
      }
    }
    if (open) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  if (!open) return null;

  function handleCancel() {
    onCancel?.();
    onClose();
  }

  function handleConfirm() {
    onConfirm?.();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4 py-8">
      <div className="fixed inset-0 bg-black/40" onClick={handleCancel} />

      <div
        className={`relative w-full ${maxWidth} bg-white rounded-lg shadow-2xl flex flex-col max-h-full`}
      >
        {title && (
          <div className="flex items-center justify-between p-6 pb-4 shrink-0 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">{title}</h3>
            <button
              aria-label="Close modal"
              onClick={handleCancel}
              className="inline-flex items-center justify-center rounded-md p-2 text-gray-500 hover:text-gray-800 cursor-pointer hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 011.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          </div>
        )}

        <div className="p-6 overflow-y-auto flex-1">{children}</div>

        {showFooter && (
          <div className="flex items-center justify-end gap-3 px-6 py-4 shrink-0 border-t border-gray-200">
            <Button onClick={handleCancel} variant="outline">
              {cancelText}
            </Button>

            <Button
              onClick={handleConfirm}
              disabled={confirmDisabled || confirmLoading}
              variant="tertiary"
            >
              {confirmText}
              {confirmLoading && (
                <SpinnerIcon className="animate-spin" width={16} height={16} />
              )}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
