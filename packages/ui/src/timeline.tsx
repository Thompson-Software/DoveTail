import type {ReactNode} from 'react';
import {cn} from './cn';

export interface TimelineItem {
  id: string;
  title: ReactNode;
  description?: ReactNode;
  time?: ReactNode;
  icon?: ReactNode;
  /** Colors the node dot. */
  tone?: 'accent' | 'success' | 'warning' | 'danger' | 'neutral';
}

export interface TimelineProps {
  items: TimelineItem[];
  className?: string;
}

const tones: Record<NonNullable<TimelineItem['tone']>, string> = {
  accent: 'border-accent bg-accent',
  success: 'border-success bg-success',
  warning: 'border-warning bg-warning',
  danger: 'border-danger bg-danger',
  neutral: 'border-border-strong bg-border',
};

/** Vertical activity history — connected nodes with times. */
export function Timeline({items, className}: TimelineProps) {
  return (
    <ol className={cn('relative flex list-none flex-col p-0', className)}>
      {items.map((item, i) => (
        <li key={item.id} className="relative flex gap-3 pb-5 last:pb-0">
          {i < items.length - 1 && (
            <span aria-hidden="true" className="absolute bottom-0 left-[5px] top-4 w-px bg-border" />
          )}
          {item.icon ? (
            <span aria-hidden="true" className="z-10 flex size-3 shrink-0 translate-y-1 items-center justify-center text-fg-subtle" style={{width: 11}}>
              {item.icon}
            </span>
          ) : (
            <span
              aria-hidden="true"
              className={cn('z-10 mt-1.5 size-[11px] shrink-0 rounded-full border-2', tones[item.tone ?? 'neutral'])}
            />
          )}
          <div className="flex min-w-0 flex-1 flex-col gap-0.5">
            <div className="flex flex-wrap items-baseline justify-between gap-x-3">
              <span className="text-sm font-medium text-fg">{item.title}</span>
              {item.time && <span className="text-xs tabular-nums text-fg-subtle">{item.time}</span>}
            </div>
            {item.description && <span className="text-sm text-fg-muted">{item.description}</span>}
          </div>
        </li>
      ))}
    </ol>
  );
}
