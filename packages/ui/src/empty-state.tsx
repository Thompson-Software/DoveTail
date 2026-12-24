import type {HTMLAttributes, ReactNode, Ref} from 'react';
import {cn} from './cn';

export interface EmptyStateProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  icon?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  /** Primary action — usually a Button. */
  action?: ReactNode;
  /** Secondary text link/button. */
  secondaryAction?: ReactNode;
  size?: 'sm' | 'md';
  ref?: Ref<HTMLDivElement>;
}

/** Zero-data placeholder — first-run screens, empty searches, cleared lists. */
export function EmptyState({icon, title, description, action, secondaryAction, size = 'md', className, ref, ...rest}: EmptyStateProps) {
  return (
    <div
      ref={ref}
      className={cn(
        'flex w-full flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border bg-surface text-center',
        size === 'md' ? 'px-6 py-12' : 'px-4 py-8',
        className,
      )}
      {...rest}>
      {icon && (
        <span aria-hidden="true" className="mb-1 flex size-12 items-center justify-center rounded-xl bg-subtle text-fg-subtle">
          {icon}
        </span>
      )}
      <h3 className={cn('font-semibold text-fg', size === 'md' ? 'text-lg' : 'text-md')}>{title}</h3>
      {description && <p className="max-w-sm text-sm text-fg-muted text-pretty">{description}</p>}
      {(action || secondaryAction) && (
        <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
          {action}
          {secondaryAction}
        </div>
      )}
    </div>
  );
}
