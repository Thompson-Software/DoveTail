import {useState} from 'react';
import type {ReactNode} from 'react';
import {cn} from './cn';

export interface BottomTabBarItem {
  id: string;
  label: string;
  icon: ReactNode;
  badge?: number;
}

export interface BottomTabBarProps {
  items: BottomTabBarItem[];
  value?: string;
  defaultValue?: string;
  onChange?: (id: string) => void;
  className?: string;
}

/** Mobile bottom navigation — fixed to the viewport bottom. */
export function BottomTabBar({items, value, defaultValue, onChange, className}: BottomTabBarProps) {
  const [internal, setInternal] = useState(defaultValue ?? items[0]?.id);
  const current = value ?? internal;

  return (
    <nav
      aria-label="Bottom navigation"
      className={cn(
        'fixed inset-x-0 bottom-0 z-sticky flex items-stretch justify-around border-t border-border bg-surface pb-[env(safe-area-inset-bottom)]',
        className,
      )}>
      {items.map((item) => {
        const active = item.id === current;
        return (
          <button
            key={item.id}
            type="button"
            aria-label={item.label}
            aria-current={active ? 'page' : undefined}
            onClick={() => { setInternal(item.id); onChange?.(item.id); }}
            className={cn(
              'relative flex min-h-14 min-w-16 flex-1 cursor-pointer flex-col items-center justify-center gap-0.5 py-1.5 transition-colors motion-reduce:transition-none',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent',
              active ? 'text-accent-text' : 'text-fg-subtle hover:text-fg-muted',
            )}>
            <span className="relative">
              {item.icon}
              {item.badge != null && item.badge > 0 && (
                <span className="absolute -right-2 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-danger-strong px-1 text-xs font-semibold text-danger-strong-fg">
                  {item.badge > 99 ? '99+' : item.badge}
                </span>
              )}
            </span>
            <span className={cn('text-xs', active && 'font-semibold')}>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
