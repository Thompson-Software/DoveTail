import {useId, useState, type KeyboardEvent, type ReactNode} from 'react';
import {cn} from './cn';

export interface TabItem {
  id: string;
  label: ReactNode;
  content: ReactNode;
  disabled?: boolean;
}

export interface TabsProps {
  items: TabItem[];
  defaultValue?: string;
  value?: string;
  onValueChange?: (value: string) => void;
  className?: string;
}

/** Simple tab list — arrow-key navigable, panels linked via aria-controls. */
export function Tabs({items, defaultValue, value, onValueChange, className}: TabsProps) {
  const baseId = useId();
  const [internal, setInternal] = useState(defaultValue ?? items[0]?.id);
  const active = value ?? internal;

  const select = (id: string) => {
    if (value === undefined) setInternal(id);
    onValueChange?.(id);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const enabled = items.filter((t) => !t.disabled);
    const idx = enabled.findIndex((t) => t.id === active);
    let next = -1;
    if (e.key === 'ArrowRight') next = (idx + 1) % enabled.length;
    if (e.key === 'ArrowLeft') next = (idx - 1 + enabled.length) % enabled.length;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = enabled.length - 1;
    if (next >= 0) {
      e.preventDefault();
      select(enabled[next]!.id);
      document.getElementById(`${baseId}-tab-${enabled[next]!.id}`)?.focus();
    }
  };

  const current = items.find((t) => t.id === active);

  return (
    <div className={className}>
      <div
        role="tablist"
        onKeyDown={onKeyDown}
        className="flex gap-1 overflow-x-auto border-b border-border">
        {items.map((tab) => {
          const selected = tab.id === active;
          return (
            <button
              key={tab.id}
              id={`${baseId}-tab-${tab.id}`}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-controls={`${baseId}-panel-${tab.id}`}
              tabIndex={selected ? 0 : -1}
              disabled={tab.disabled}
              onClick={() => select(tab.id)}
              className={cn(
                '-mb-px shrink-0 border-b-2 px-3 py-2 text-md font-medium whitespace-nowrap transition',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
                selected
                  ? 'border-accent text-accent-text'
                  : 'border-transparent text-fg-muted hover:text-fg',
                tab.disabled && 'cursor-not-allowed opacity-50',
              )}>
              {tab.label}
            </button>
          );
        })}
      </div>
      <div
        role="tabpanel"
        id={`${baseId}-panel-${current?.id}`}
        aria-labelledby={`${baseId}-tab-${current?.id}`}
        className="pt-4 text-md text-fg">
        {current?.content}
      </div>
    </div>
  );
}
