import { useEffect } from 'react';
import { Check, X } from 'lucide-react';

export interface ConfirmationModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  onCancel?: () => void;
  title?: string;
  message?: string;
  confirmText?: string;
  cancelText?: string;
}

export default function ConfirmationModal({
  open,
  onClose,
  onConfirm,
  onCancel,
  title = 'Confirmation',
  message = 'Are you sure you want to continue with this ? If yes click continue or click cancel to go back.',
  confirmText = 'Continue',
  cancelText = 'Cancel',
}: ConfirmationModalProps) {
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        handleCancel();
      }
    }
    if (open) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  function handleCancel() {
    onCancel?.();
    onClose();
  }

  function handleConfirm() {
    onConfirm();
    onClose();
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4 py-8">
      <div
        className="fixed inset-0 bg-black/40"
        onClick={handleCancel}
        aria-hidden
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirmation-modal-title"
        aria-describedby="confirmation-modal-description"
        className="relative w-full max-w-md bg-white rounded-lg shadow-xl flex flex-col"
      >
        {/* Header: icon + title + close */}
        <div className="flex items-center justify-between p-6 pb-4 shrink-0">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-amber-100 text-amber-700 shrink-0">
              <Check className="w-5 h-5" strokeWidth={2.5} aria-hidden />
            </div>
            <h2
              id="confirmation-modal-title"
              className="text-lg font-semibold text-gray-900"
            >
              {title}
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close"
            onClick={handleCancel}
            className="inline-flex items-center justify-center rounded-md p-2 text-gray-500 hover:text-gray-800 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden />
          </button>
        </div>

        {/* Content */}
        <div className="px-6 pb-6">
          <p
            id="confirmation-modal-description"
            className="text-sm text-gray-600 leading-relaxed"
          >
            {message}
          </p>
        </div>

        {/* Footer: Cancel + Continue */}
        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-gray-200 bg-gray-50/50 rounded-b-lg">
          <button
            type="button"
            onClick={handleCancel}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 hover:bg-gray-300 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-gray-300 cursor-pointer"
          >
            {cancelText}
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            className="px-4 py-2 text-sm font-medium text-white bg-tertiary hover:bg-tertiary/90 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-tertiary/50 cursor-pointer"
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}
