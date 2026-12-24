import type {ReactNode} from 'react';
import {cn} from './cn';
import {Button} from './button';

export interface CoachmarkProps {
  /** Step indicator, e.g. "2 of 5". */
  step?: ReactNode;
  title: ReactNode;
  children?: ReactNode;
  /** Anchor the card around this element — wrap it. */
  anchor: ReactNode;
  side?: 'top' | 'bottom';
  onNext?: () => void;
  onDismiss?: () => void;
  nextLabel?: ReactNode;
  className?: string;
}

/** Onboarding hint anchored to an element — the anchor gets an accent ring. */
export function Coachmark({
  step,
  title,
  children,
  anchor,
  side = 'bottom',
  onNext,
  onDismiss,
  nextLabel = 'Next',
  className,
}: CoachmarkProps) {
  return (
    <span className="relative inline-block">
      <span className="inline-flex rounded-md ring-2 ring-accent ring-offset-2 ring-offset-bg">{anchor}</span>
      <span
        role="note"
        className={cn(
          'absolute z-tooltip block w-64 rounded-lg border border-border bg-surface p-4 shadow-overlay',
          side === 'bottom' ? 'left-0 top-full mt-3' : 'bottom-full left-0 mb-3',
          className,
        )}>
        <span className="flex flex-col gap-1.5">
          {step && <span className="text-xs font-medium text-accent-text">{step}</span>}
          <span className="text-sm font-semibold text-fg">{title}</span>
          {children && <span className="text-sm text-fg-muted">{children}</span>}
          <span className="mt-2 flex items-center justify-end gap-2">
            {onDismiss && (
              <Button variant="ghost" size="sm" onClick={onDismiss}>Skip</Button>
            )}
            {onNext && (
              <Button size="sm" onClick={onNext}>{nextLabel}</Button>
            )}
          </span>
        </span>
      </span>
    </span>
  );
}
