import type {ReactNode} from 'react';
import {cn} from './cn';

export interface KeyValueItem {
  key: ReactNode;
  value: ReactNode;
  /** Extra content after the value — copy button, badge. */
  trailing?: ReactNode;
}

export interface KeyValueListProps {
  items: KeyValueItem[];
  /** Rows vs definition-list grid. */
  layout?: 'rows' | 'grid';
  className?: string;
}

/** Detail display — settings summaries, metadata, API object details. */
export function KeyValueList({items, layout = 'rows', className}: KeyValueListProps) {
  if (layout === 'grid') {
    return (
      <dl className={cn('grid grid-cols-[auto_1fr] gap-x-6 gap-y-2', className)}>
        {items.map((item, i) => (
          <div key={i} className="contents">
            <dt className="text-sm text-fg-muted">{item.key}</dt>
            <dd className="flex items-center gap-2 text-sm font-medium text-fg">{item.value}{item.trailing}</dd>
          </div>
        ))}
      </dl>
    );
  }

  return (
    <dl className={cn('flex flex-col divide-y divide-border-soft rounded-lg border border-border bg-surface', className)}>
      {items.map((item, i) => (
        <div key={i} className="flex items-center justify-between gap-4 px-4 py-2.5">
          <dt className="text-sm text-fg-muted">{item.key}</dt>
          <dd className="flex items-center gap-2 text-sm font-medium text-fg">{item.value}{item.trailing}</dd>
        </div>
      ))}
    </dl>
  );
}
