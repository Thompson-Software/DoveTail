import {useMemo, useState} from 'react';
import type {ReactNode} from 'react';
import {cn} from './cn';
import {inputBase, inputFocus} from './input-styles';
import {Button} from './button';

export interface TransferItem {
  value: string;
  label: ReactNode;
  keywords?: string;
  disabled?: boolean;
}

export interface TransferListProps {
  /** The universe of items — `value` determines which side each sits on. */
  items: TransferItem[];
  /** Values in the right pane. */
  value?: string[];
  defaultValue?: string[];
  onChange?: (values: string[]) => void;
  leftTitle?: ReactNode;
  rightTitle?: ReactNode;
  searchable?: boolean;
  emptyMessage?: ReactNode;
  className?: string;
}

function Pane({
  title,
  items,
  checked,
  onToggle,
  searchable,
  emptyMessage,
  ariaLabel,
}: {
  title: ReactNode;
  items: TransferItem[];
  checked: Set<string>;
  onToggle: (value: string) => void;
  searchable: boolean;
  emptyMessage: ReactNode;
  ariaLabel: string;
}) {
  const [query, setQuery] = useState('');
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((item) => {
      const label = typeof item.label === 'string' ? item.label : '';
      return label.toLowerCase().includes(q) || item.keywords?.toLowerCase().includes(q);
    });
  }, [items, query]);

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-lg border border-border bg-surface">
      <div className="border-b border-border-soft px-3 py-2 text-sm font-semibold text-fg">{title}</div>
      {searchable && (
        <div className="border-b border-border-soft px-2 py-1.5">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter…"
            aria-label={`${ariaLabel} filter`}
            className={cn(inputBase, inputFocus, 'w-full px-2 py-1 text-sm')}
          />
        </div>
      )}
      <ul role="listbox" aria-multiselectable="true" aria-label={ariaLabel} className="max-h-56 min-h-32 flex-1 overflow-y-auto py-1">
        {filtered.length === 0 && <li className="px-3 py-2 text-sm text-fg-muted">{emptyMessage}</li>}
        {filtered.map((item) => {
          const on = checked.has(item.value);
          return (
            <li
              key={item.value}
              role="option"
              aria-selected={on}
              aria-disabled={item.disabled || undefined}
              onClick={() => !item.disabled && onToggle(item.value)}
              className={cn(
                'flex items-center gap-2.5 px-3 py-1.5 text-sm transition-colors',
                item.disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer hover:bg-subtle',
                on && 'bg-subtle',
              )}>
              <span
                aria-hidden="true"
                className={cn(
                  'flex size-4 shrink-0 items-center justify-center rounded border transition-colors',
                  on ? 'border-accent-strong bg-accent-strong text-accent-strong-fg' : 'border-border',
                )}>
                {on && (
                  <svg width="10" height="10" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m2.5 6.5 2.5 2.5 4.5-5" />
                  </svg>
                )}
              </span>
              <span className="min-w-0 flex-1 truncate text-fg">{item.label}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** Dual-pane move-between picker — select rows, move with the middle buttons.
 *  Honest about direction: arrows only fire when their side has selections. */
export function TransferList({
  items,
  value,
  defaultValue = [],
  onChange,
  leftTitle = 'Available',
  rightTitle = 'Selected',
  searchable = true,
  emptyMessage = 'Nothing here.',
  className,
}: TransferListProps) {
  const [internal, setInternal] = useState<string[]>(defaultValue);
  const [leftChecked, setLeftChecked] = useState<Set<string>>(new Set());
  const [rightChecked, setRightChecked] = useState<Set<string>>(new Set());
  const current = value ?? internal;

  const commit = (next: string[]) => {
    setInternal(next);
    onChange?.(next);
  };

  const toggleIn = (set: Set<string>, setter: (s: Set<string>) => void) => (v: string) => {
    const next = new Set(set);
    if (next.has(v)) next.delete(v);
    else next.add(v);
    setter(next);
  };

  const leftItems = items.filter((item) => !current.includes(item.value));
  const rightItems = items.filter((item) => current.includes(item.value));

  const moveRight = () => {
    commit([...current, ...leftChecked]);
    setLeftChecked(new Set());
  };
  const moveLeft = () => {
    commit(current.filter((v) => !rightChecked.has(v)));
    setRightChecked(new Set());
  };
  const moveAllRight = () => {
    commit([...new Set([...current, ...items.filter((i) => !i.disabled).map((i) => i.value)])]);
  };
  const moveAllLeft = () => {
    commit([]);
  };

  return (
    <div className={cn('flex flex-col items-stretch gap-2 sm:flex-row sm:items-center', className)}>
      <Pane title={leftTitle} items={leftItems} checked={leftChecked} onToggle={toggleIn(leftChecked, setLeftChecked)} searchable={searchable} emptyMessage={emptyMessage} ariaLabel="Available" />
      <div className="flex shrink-0 flex-row justify-center gap-1.5 sm:flex-col">
        <Button variant="ghost" size="sm" aria-label="Move all right" onClick={moveAllRight} disabled={leftItems.length === 0} className="h-8 w-8 px-0">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" className="rotate-90 sm:rotate-0"><path d="M2 7h10M9 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /><path d="m4.5 4 3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </Button>
        <Button variant="ghost" size="sm" aria-label="Move selected right" onClick={moveRight} disabled={leftChecked.size === 0} className="h-8 w-8 px-0">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" className="rotate-90 sm:rotate-0"><path d="M3 7h8M8.5 4.5 11 7l-2.5 2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </Button>
        <Button variant="ghost" size="sm" aria-label="Move selected left" onClick={moveLeft} disabled={rightChecked.size === 0} className="h-8 w-8 px-0">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" className="-rotate-90 sm:rotate-0"><path d="M11 7H3M5.5 4.5 3 7l2.5 2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </Button>
        <Button variant="ghost" size="sm" aria-label="Move all left" onClick={moveAllLeft} disabled={rightItems.length === 0} className="h-8 w-8 px-0">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true" className="-rotate-90 sm:rotate-0"><path d="M12 7H2M5 4 2 7l3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /><path d="m9.5 4-3 3 3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </Button>
      </div>
      <Pane title={rightTitle} items={rightItems} checked={rightChecked} onToggle={toggleIn(rightChecked, setRightChecked)} searchable={searchable} emptyMessage={emptyMessage} ariaLabel="Selected" />
    </div>
  );
}
