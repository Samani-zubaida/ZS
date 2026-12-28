'use client';

import { X } from "lucide-react";
import { type ReactNode, useEffect, useId, useRef } from "react";

interface PortfolioDialogProps {
  open: boolean;
  onClose: () => void;
  eyebrow: string;
  title: string;
  closeLabel: string;
  children: ReactNode;
}

/**
 * Accessible native modal <dialog> wrapper with top-layer focus management,
 * Escape/backdrop dismissal, and consistent earthy editorial styling.
 */
export function PortfolioDialog({
  open,
  onClose,
  eyebrow,
  title,
  closeLabel,
  children,
}: PortfolioDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          onClose();
        }
      }}
      className="portfolio-dialog m-auto w-[min(92dvw,30rem)] rounded-3xl border border-forest/20 bg-cream-elevated p-6 text-charcoal shadow-2xl sm:p-7"
    >
      {open && (
        <div className="space-y-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-clay">
                {eyebrow}
              </span>
              <h2
                id={titleId}
                className="mt-1 font-display text-2xl font-bold tracking-tight text-forest"
              >
                {title}
              </h2>
            </div>

            <button
              type="button"
              aria-label={closeLabel}
              onClick={onClose}
              className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-full border border-forest/15 bg-cream text-forest transition-colors hover:bg-sand-soft"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {children}

          <div className="flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-10 items-center rounded-full bg-forest px-5 py-2 text-sm font-medium text-cream transition-colors hover:bg-forest-deep"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
