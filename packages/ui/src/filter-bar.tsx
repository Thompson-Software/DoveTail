import type {ReactNode} from 'react';
import {cn} from './cn';

export interface FilterBarProps {
  /** Search input — usually SearchInput. */
  search?: ReactNode;
  /** Filter chips/dropdowns. */
  children: ReactNode;
  /** Right-aligned actions — sort, view toggle, export. */
  actions?: ReactNode;
  className?: string;
}

/** Toolbar above a list/table — search + filters + actions in one row. */
export function FilterBar({search, children, actions, className}: FilterBarProps) {
  return (
    <div className={cn('flex flex-wrap items-center gap-2', className)}>
      {search && <div className="min-w-40">{search}</div>}
      <div className="flex flex-1 flex-wrap items-center gap-1.5">{children}</div>
      {actions && <div className="flex items-center gap-1.5">{actions}</div>}
    </div>
  );
}
