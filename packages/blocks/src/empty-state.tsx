import type {ReactNode} from 'react';
import {cn} from '@dovetail/ui';

export interface EmptyStateProps {
  /** Icon or illustration — rendered in a soft tile. */
  icon?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  /** Primary action (usually a Button). */
  action?: ReactNode;
  /** Secondary action. */
  secondaryAction?: ReactNode;
  className?: string;
}

/** Empty state — centered icon, copy, and actions for zero-data screens. */
export function EmptyState({
  icon,
  title,
  description,
  action,
  secondaryAction,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center gap-4 rounded-lg border border-dashed border-border px-6 py-16 text-center',
        className,
      )}>
      {icon && (
        <span className="flex size-14 items-center justify-center rounded-full bg-subtle text-fg-subtle">
          {icon}
        </span>
      )}
      <div className="flex flex-col gap-1.5">
        <h3 className="text-lg font-semibold text-fg">{title}</h3>
        {description && <p className="max-w-sm text-md text-fg-muted">{description}</p>}
      </div>
      {(action || secondaryAction) && (
        <div className="flex flex-wrap items-center justify-center gap-3">
          {action}
          {secondaryAction}
        </div>
      )}
    </div>
  );
}

