import type {ReactNode} from 'react';
import {cn} from './cn';
import {Tooltip} from './tooltip';

export interface DockItem {
  id: string;
  label: string;
  icon: ReactNode;
  active?: boolean;
  onClick?: () => void;
}

export interface DockProps {
  items: DockItem[];
  /** Content pinned to the right (after a separator) — e.g. theme toggle. */
  trailing?: ReactNode;
  className?: string;
}

/** macOS-style dock — centered floating icon bar with tooltips. */
export function Dock({items, trailing, className}: DockProps) {
  return (
    <nav
      aria-label="Dock"
      className={cn(
        'mx-auto flex w-fit items-end gap-1 rounded-2xl border border-border bg-surface/80 px-2 py-1.5 shadow-lg backdrop-blur',
        className,
      )}>
      {items.map((item) => (
        <Tooltip key={item.id} content={item.label}>
          <button
            type="button"
            aria-label={item.label}
            aria-current={item.active ? 'page' : undefined}
            onClick={item.onClick}
            className={cn(
              'relative flex size-11 cursor-pointer items-center justify-center rounded-xl text-fg-muted transition-all',
              'hover:bg-subtle hover:text-fg hover:-translate-y-1',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
              'motion-reduce:transition-none motion-reduce:hover:translate-y-0',
              item.active && 'text-accent-text',
            )}>
            {item.icon}
            {item.active && <span aria-hidden="true" className="absolute -bottom-1 size-1 rounded-full bg-accent" />}
          </button>
        </Tooltip>
      ))}
      {trailing && (
        <>
          <span aria-hidden="true" className="mx-1 h-8 w-px bg-border-soft" />
          {trailing}
        </>
      )}
    </nav>
  );
}
