import type {ReactNode} from 'react';
import {cn} from '@dovetail/ui';

export interface PageHeaderProps {
  title: ReactNode;
  description?: ReactNode;
  /** Breadcrumb or eyebrow above the title. */
  eyebrow?: ReactNode;
  /** Right-side actions (buttons, menus…). */
  actions?: ReactNode;
  className?: string;
}

/** Page header — title, optional description and actions row. */
export function PageHeader({title, description, eyebrow, actions, className}: PageHeaderProps) {
  return (
    <div className={cn('flex flex-wrap items-end justify-between gap-4', className)}>
      <div className="flex flex-col gap-1.5">
        {eyebrow}
        <h1 className="text-3xl font-bold tracking-tight text-fg">{title}</h1>
        {description && <p className="max-w-2xl text-md text-fg-muted">{description}</p>}
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </div>
  );
}
