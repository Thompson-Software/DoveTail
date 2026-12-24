import type {HTMLAttributes, ReactNode, Ref} from 'react';
import {cn} from './cn';

export interface ActionBarProps extends HTMLAttributes<HTMLDivElement> {
  /** Leading content — selection count, icon, label. */
  leading?: ReactNode;
  children: ReactNode;
  ref?: Ref<HTMLDivElement>;
}

/** Contextual bar for bulk actions — appears over content (usually fixed
 *  bottom-center) when rows/items are selected. */
export function ActionBar({leading, className, children, ref, ...rest}: ActionBarProps) {
  return (
    <div
      ref={ref}
      role="toolbar"
      aria-label="Bulk actions"
      className={cn(
        'flex w-fit items-center gap-2 rounded-xl border border-border bg-inverse px-3 py-2 text-inverse-fg shadow-lg',
        className,
      )}
      {...rest}>
      {leading && <span className="pl-1 text-sm font-medium">{leading}</span>}
      {leading && <span aria-hidden="true" className="h-5 w-px bg-inverse-fg/20" />}
      <span className="flex items-center gap-1">{children}</span>
    </div>
  );
}
