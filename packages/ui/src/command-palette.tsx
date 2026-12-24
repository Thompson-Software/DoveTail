import {useEffect, useMemo, useRef, useState} from 'react';
import type {ReactNode} from 'react';
import {cn} from './cn';
import {Input} from './input';

export interface CommandItem {
  id: string;
  label: ReactNode;
  /** Extra searchable text (keywords, description). */
  keywords?: string;
  icon?: ReactNode;
  /** Right-aligned hint — often a Kbd shortcut. */
  hint?: ReactNode;
  group?: string;
  onSelect?: () => void;
}

export interface CommandPaletteProps {
  open: boolean;
  onOpenChange?: (open: boolean) => void;
  items: CommandItem[];
  placeholder?: string;
  /** Shown when nothing matches. */
  emptyMessage?: ReactNode;
}

/** ⌘K command menu — search input, grouped results, arrow-key navigation,
 *  Enter selects, Escape closes. */
export function CommandPalette({
  open,
  onOpenChange,
  items,
  placeholder = 'Type a command or search…',
  emptyMessage = 'No results.',
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((i) => {
      const label = typeof i.label === 'string' ? i.label : '';
      return label.toLowerCase().includes(q) || i.keywords?.toLowerCase().includes(q);
    });
  }, [items, query]);

  const groups = useMemo(() => {
    const map = new Map<string, CommandItem[]>();
    for (const item of filtered) {
      const g = item.group ?? '';
      if (!map.has(g)) map.set(g, []);
      map.get(g)!.push(item);
    }
    return [...map.entries()];
  }, [filtered]);

  useEffect(() => {
    if (open) { setQuery(''); setActive(0); }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onOpenChange?.(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onOpenChange]);

  useEffect(() => {
    listRef.current?.querySelector('[data-active="true"]')?.scrollIntoView({block: 'nearest'});
  }, [active]);

  if (!open) return null;

  const flat = filtered;
  const select = (item: CommandItem) => {
    item.onSelect?.();
    onOpenChange?.(false);
  };

  let idx = -1;
  return (
    <div className="fixed inset-0 z-modal flex items-start justify-center p-4 pt-[15vh]">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-scrim"
        onClick={() => onOpenChange?.(false)}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        className="relative flex w-full max-w-lg flex-col overflow-hidden rounded-xl border border-border bg-surface shadow-lg">
        <div className="border-b border-border-soft p-3">
          <Input
            autoFocus
            value={query}
            onChange={(e) => { setQuery(e.target.value); setActive(0); }}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') { setActive((a) => Math.min(a + 1, flat.length - 1)); e.preventDefault(); }
              if (e.key === 'ArrowUp') { setActive((a) => Math.max(a - 1, 0)); e.preventDefault(); }
              if (e.key === 'Enter' && flat[active]) select(flat[active]);
            }}
            placeholder={placeholder}
            aria-label="Search commands"
            className="border-transparent shadow-none focus-visible:ring-0"
          />
        </div>
        <div ref={listRef} className="max-h-72 overflow-y-auto p-2" role="listbox">
          {flat.length === 0 && (
            <div className="px-3 py-6 text-center text-sm text-fg-muted">{emptyMessage}</div>
          )}
          {groups.map(([group, groupItems]) => (
            <div key={group || '_'}>
              {group && (
                <div className="px-2.5 pb-1 pt-2 text-xs font-medium text-fg-subtle">{group}</div>
              )}
              {groupItems.map((item) => {
                idx += 1;
                const myIdx = idx;
                const isActive = myIdx === active;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="option"
                    aria-selected={isActive}
                    data-active={isActive}
                    onClick={() => select(item)}
                    onMouseEnter={() => setActive(myIdx)}
                    className={cn(
                      'flex min-h-10 w-full cursor-pointer items-center gap-2.5 rounded-md px-2.5 py-2 text-left text-sm transition-colors motion-reduce:transition-none',
                      isActive ? 'bg-subtle text-fg' : 'text-fg-muted',
                    )}>
                    {item.icon && <span aria-hidden="true" className="shrink-0 text-fg-subtle">{item.icon}</span>}
                    <span className="flex-1 truncate">{item.label}</span>
                    {item.hint && <span className="shrink-0 text-xs text-fg-subtle">{item.hint}</span>}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
