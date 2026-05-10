import type { ReactNode } from "react";

export interface ModalProps {
  open: boolean;
  title?: string;
  onClose: () => void;
  children: ReactNode;
  /** Extra classes on the panel (e.g. elimination modal). */
  panelClassName?: string;
}

export function Modal({ open, title, onClose, children, panelClassName = "" }: ModalProps) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
      <div
        className={`w-full max-w-md rounded-xl border border-night-border bg-night-card p-4 shadow-xl ${panelClassName}`.trim()}
      >
        <div className="mb-3 flex items-center justify-between gap-2">
          {title ? <h2 className="font-display text-lg font-semibold text-night-fg">{title}</h2> : <span />}
          <button
            type="button"
            className="rounded-md px-2 py-1 text-sm text-muted hover:bg-night-bg hover:text-white"
            onClick={onClose}
          >
            Close
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
