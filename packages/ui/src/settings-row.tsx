import type {ReactNode} from 'react';
import {cn} from './cn';

export interface SettingsRowProps {
  label: ReactNode;
  description?: ReactNode;
  /** The control — Switch, Select, Button. */
  children: ReactNode;
  /** Marks the row dangerous (delete account etc). */
  destructive?: boolean;
  className?: string;
}

/** Label + control row for settings pages — consistent spacing/typography. */
export function SettingsRow({label, description, children, destructive = false, className}: SettingsRowProps) {
  return (
    <div className={cn('flex items-center justify-between gap-6 py-4', className)}>
      <div className="flex min-w-0 flex-col gap-0.5">
        <span className={cn('text-sm font-medium', destructive ? 'text-danger-text' : 'text-fg')}>{label}</span>
        {description && <span className="text-sm text-fg-muted text-pretty">{description}</span>}
      </div>
      <div className="shrink-0">{children}</div>
    </div>
  );
}
