import React, { useEffect, useId, useRef } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Info,
  X,
} from 'lucide-react';

const STATUS_BADGE_MAP = {
  published: 'bg-[#9AC21E] text-[#14091E] border-[#14091E]',
  draft: 'bg-[#EAE5F0] text-[#14091E] border-[#14091E]',
  unpublished: 'bg-[#FFF3CD] text-[#5C4300] border-[#14091E]',
  scheduled: 'bg-[#F5E11B] text-[#14091E] border-[#14091E]',
  archived: 'bg-[#E2E8F0] text-[#475569] border-[#475569]',
  new: 'bg-[#E61C7A] text-white border-[#14091E]',
  in_review: 'bg-[#F26D1F] text-white border-[#14091E]',
  handled: 'bg-[#9AC21E] text-[#14091E] border-[#14091E]',
  super_admin: 'bg-[#5B1E84] text-[#F5E11B] border-[#14091E]',
  admin: 'bg-[#E61C7A] text-white border-[#14091E]',
  editor: 'bg-[#F5E11B] text-[#14091E] border-[#14091E]',
  active: 'bg-[#9AC21E] text-[#14091E] border-[#14091E]',
  inactive: 'bg-[#FEE2E2] text-[#991B1B] border-[#991B1B]',
};

export function AdminStatusBadge({ value, label, className = '' }) {
  const key = typeof value === 'string' ? value.toLowerCase() : '';
  const style = STATUS_BADGE_MAP[key] || 'bg-white text-[#14091E] border-[#14091E]';
  const text = label || (typeof value === 'string' ? value.replace(/_/g, ' ') : '—');
  return (
    <span
      className={`datara-mono-label inline-flex items-center rounded border px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider ${style} ${className}`}
    >
      {text}
    </span>
  );
}

export function AdminAlert({ variant = 'info', title, message, onDismiss, className = '' }) {
  if (!message && !title) return null;

  const styles = {
    error: 'border-[#C41264] bg-[#FFF5F9] text-[#7A093C]',
    success: 'border-[#3F6212] bg-[#F7FEE7] text-[#365314]',
    warning: 'border-[#B45309] bg-[#FFFBEB] text-[#78350F]',
    info: 'border-[#5B1E84] bg-[#F5EFFB] text-[#3D105E]',
  };

  const Icon = variant === 'error' ? AlertCircle : variant === 'success' ? CheckCircle2 : Info;
  const roleAttr = variant === 'error' || variant === 'warning' ? 'alert' : 'status';

  return (
    <div
      role={roleAttr}
      aria-live={variant === 'error' ? 'assertive' : 'polite'}
      className={`flex items-start justify-between gap-3 rounded-lg border-2 px-4 py-3 text-sm ${
        styles[variant] || styles.info
      } ${className}`}
    >
      <div className="flex items-start gap-2.5">
        <Icon className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
        <div>
          {title && <p className="font-bold leading-snug">{title}</p>}
          {message && <p className={title ? 'mt-0.5 leading-snug' : 'leading-snug'}>{message}</p>}
        </div>
      </div>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss notice"
          className="rounded p-1 hover:bg-black/5"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

/**
 * Accessible native <dialog> wrapper managed with showModal().
 * Uses native Esc handling and top-layer backdrop without role="dialog" duplication.
 */
export function AdminDialog({
  open,
  onClose,
  title,
  subtitle,
  children,
  maxWidthClass = 'w-full max-w-2xl',
  dismissOnBackdrop = false,
}) {
  const dialogRef = useRef(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      if (typeof dialog.showModal === 'function') {
        if (!dialog.open) dialog.showModal();
      } else {
        dialog.setAttribute('open', '');
      }
    } else if (typeof dialog.close === 'function') {
      if (dialog.open) dialog.close();
    } else {
      dialog.removeAttribute('open');
    }
  }, [open]);

  if (!open) return null;

  const handleCancel = (event) => {
    event.preventDefault();
    onClose?.();
  };

  const handleBackdropClick = (event) => {
    if (!dismissOnBackdrop) return;
    if (event.target === dialogRef.current) {
      onClose?.();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={handleCancel}
      onClick={handleBackdropClick}
      className={`datara-admin-dialog rounded-lg ${maxWidthClass}`}
    >
      <div className="flex flex-col max-h-[calc(100dvh-2rem)]">
        <header className="flex items-start justify-between gap-4 border-b-2 border-[#14091E] bg-[#FAF7FD] px-5 py-4">
          <div className="min-w-0">
            <h2 id={titleId} className="datara-heading text-lg font-extrabold text-[#14091E]">
              {title}
            </h2>
            {subtitle && <p className="mt-0.5 text-xs text-[#574864]">{subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded border-2 border-[#14091E] bg-white text-[#14091E] hover:bg-[#F5E11B]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </header>
        <div className="overflow-y-auto px-5 py-4">{children}</div>
      </div>
    </dialog>
  );
}

/**
 * Accessible confirmation modal for destructive operations (deletes, role revocations).
 */
export function ConfirmDialog({
  open,
  title = 'Confirm action',
  message,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  destructive = true,
  busy = false,
  errorMessage = '',
  onConfirm,
  onCancel,
}) {
  return (
    <AdminDialog open={open} onClose={busy ? undefined : onCancel} title={title} maxWidthClass="w-full max-w-md">
      <div className="space-y-4">
        <p className="text-sm leading-relaxed text-[#14091E]/85">{message}</p>
        {errorMessage && <AdminAlert variant="error" message={errorMessage} />}
        <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
          <button
            type="button"
            autoFocus
            disabled={busy}
            onClick={onCancel}
            className="inline-flex min-h-[44px] items-center justify-center rounded border-2 border-[#14091E] bg-white px-4 py-2 text-sm font-bold text-[#14091E] hover:bg-[#EAE5F0] disabled:opacity-50"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={onConfirm}
            className={`inline-flex min-h-[44px] items-center justify-center rounded border-2 border-[#14091E] px-4 py-2 text-sm font-bold shadow-[3px_3px_0_#14091E] disabled:opacity-50 ${
              destructive
                ? 'bg-[#C41264] text-white hover:bg-[#9E0B4E]'
                : 'bg-[#F5E11B] text-[#14091E] hover:bg-[#E61C7A] hover:text-white'
            }`}
          >
            {busy ? 'Processing...' : confirmLabel}
          </button>
        </div>
      </div>
    </AdminDialog>
  );
}

export function PaginationBar({ page, pageSize, itemCount, hasMore, onPageChange }) {
  const from = itemCount === 0 ? 0 : page * pageSize + 1;
  const to = page * pageSize + itemCount;

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 pt-3 text-xs text-[#574864]">
      <p>
        Showing <span className="font-bold text-[#14091E]">{from}</span>–
        <span className="font-bold text-[#14091E]">{to}</span> (Page {page + 1})
      </p>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onPageChange(Math.max(0, page - 1))}
          disabled={page === 0}
          className="inline-flex min-h-[40px] items-center gap-1 rounded border-2 border-[#14091E] bg-white px-3 py-1.5 font-bold text-[#14091E] hover:bg-[#F5E11B] disabled:opacity-40 disabled:pointer-events-none"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          Previous
        </button>
        <button
          type="button"
          onClick={() => onPageChange(page + 1)}
          disabled={!hasMore}
          className="inline-flex min-h-[40px] items-center gap-1 rounded border-2 border-[#14091E] bg-white px-3 py-1.5 font-bold text-[#14091E] hover:bg-[#F5E11B] disabled:opacity-40 disabled:pointer-events-none"
        >
          Next
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
