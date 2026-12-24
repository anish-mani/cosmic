import { type ReactNode, useEffect } from 'react';
import { X } from 'lucide-react';

interface ModalFrameProps {
  open: boolean;
  onClose: () => void;
  title: string;
  eyebrow?: string;
  maxWidthClass?: string;
  children: ReactNode;
}

export function ModalFrame({
  open,
  onClose,
  title,
  eyebrow,
  maxWidthClass = 'max-w-3xl',
  children,
}: ModalFrameProps) {
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#050711]/88 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className={`animate-modal-enter relative w-full ${maxWidthClass} max-h-[90vh] overflow-y-auto rounded-lg bg-[#090F25] border border-[#F5F7FF]/12 shadow-2xl shadow-black/70`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 px-5 sm:px-7 py-5 border-b border-[#F5F7FF]/10">
          <div className="min-w-0">
            {eyebrow && (
              <p className="font-accent text-xs sm:text-sm font-medium tracking-[0.16em] text-[#00D9FF] mb-1">
                {eyebrow}
              </p>
            )}
            <h3 className="font-display text-lg sm:text-xl font-semibold tracking-wide text-[#F5F7FF]">
              {title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="shrink-0 w-10 h-10 inline-flex items-center justify-center rounded-md border border-[#F5F7FF]/12 text-[#A7B1C5] hover:text-[#F5F7FF] hover:border-[#00D9FF]/50 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
        <div className="p-5 sm:p-7">{children}</div>
      </div>
    </div>
  );
}
