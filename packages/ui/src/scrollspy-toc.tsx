import {useEffect, useState} from 'react';
import {cn} from './cn';

export interface TocItem {
  id: string;
  label: string;
  /** Indent level — 0 top, 1 nested. */
  depth?: number;
}

export interface ScrollspyTocProps {
  items: TocItem[];
  /** Manual override for the active id. */
  value?: string;
  'aria-label'?: string;
  className?: string;
}

/** Table of contents that tracks scroll — IntersectionObserver highlights
 *  the section in view. Anchor links smooth-scroll. */
export function ScrollspyToc({items, value, 'aria-label': ariaLabel = 'On this page', className}: ScrollspyTocProps) {
  const [active, setActive] = useState<string>(value ?? items[0]?.id ?? '');

  useEffect(() => {
    if (value != null) { setActive(value); return; }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      {rootMargin: '-10% 0px -70% 0px'},
    );
    for (const item of items) {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [items, value]);

  return (
    <nav aria-label={ariaLabel} className={cn('flex w-48 flex-col gap-0.5 border-l border-border-soft', className)}>
      {items.map((item) => {
        const isActive = item.id === active;
        return (
          <a
            key={item.id}
            href={`#${item.id}`}
            aria-current={isActive ? 'location' : undefined}
            style={{paddingLeft: `${(item.depth ?? 0) * 12 + 12}px`}}
            className={cn(
              'border-l-2 py-1 pr-2 text-sm transition-colors motion-reduce:transition-none -ml-px',
              isActive
                ? 'border-accent font-medium text-accent-text'
                : 'border-transparent text-fg-muted hover:text-fg',
            )}>
            {item.label}
          </a>
        );
      })}
    </nav>
  );
}
