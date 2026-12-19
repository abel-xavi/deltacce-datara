import React from 'react';
import { AlertTriangle } from 'lucide-react';
import SecondaryButton from './SecondaryButton';

/**
 * Accessible Ascent v2 error state component with optional retry callback.
 */
export default function ErrorState({
  title = 'Unable to load content',
  message = 'Something went wrong while loading this section. Please try again.',
  onRetry = null,
}) {
  return (
    <div
      role="alert"
      className="datara-status-card rounded-[24px] border-2 border-[#C20F66]/35 bg-[#C20F66]/8 px-6 py-10 text-center"
    >
      <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-[#C20F66]/15 text-[#C20F66]">
        <AlertTriangle className="h-5 w-5" aria-hidden="true" />
      </div>
      <h3 className="ascent-display text-lg font-extrabold text-[#1B0F2E]">{title}</h3>
      <p className="mx-auto mt-1.5 max-w-md text-[15px] text-[#54486A]">{message}</p>
      {onRetry && (
        <div className="mt-5">
          <SecondaryButton onClick={onRetry}>Try Again</SecondaryButton>
        </div>
      )}
    </div>
  );
}
