import {useEffect, useRef, useState} from 'react';
import type {ReactNode} from 'react';
import {cn} from './cn';

export interface MegaMenuSection {
  label: ReactNode;
  links: {href: string; label: ReactNode; description?: ReactNode; icon?: ReactNode}[];
}

export interface MegaMenuProps {
  trigger: ReactNode;
  sections: MegaMenuSection[];
  /** Right column — featured card, promo. */
  featured?: ReactNode;
  className?: string;
}

/** Full-width nav dropdown — grouped links with descriptions. */
export function MegaMenu({trigger, sections, featured, className}: MegaMenuProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDoc);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDoc);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={rootRef} className={cn('relative', className)}>
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen(!open)}
        className="flex min-h-9 cursor-pointer items-center gap-1.5 rounded-md px-3 text-sm font-medium text-fg-muted transition-colors hover:bg-subtle hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
        {trigger}
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true"
          className={cn('transition-transform motion-reduce:transition-none', open && 'rotate-180')}>
          <path d="M2 3.5l3 3 3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {open && (
        <div className={cn(
          'absolute left-1/2 top-full z-dropdown mt-2 max-w-[90vw] -translate-x-1/2 rounded-xl border border-border bg-surface p-5 shadow-overlay',
          featured && sections.length >= 3 ? 'w-[44rem]' : 'w-[36rem]',
        )}>
          <div className="flex gap-6">
            <div className={cn(
              'grid flex-1 gap-5',
              sections.length > 1 ? 'grid-cols-2' : 'grid-cols-1',
              sections.length >= 3 && 'sm:grid-cols-3',
            )}>
              {sections.map((section, i) => (
                <div key={i} className="flex flex-col gap-1">
                  <div className="whitespace-nowrap px-2 pb-1 text-xs font-semibold uppercase tracking-wide text-fg-subtle">{section.label}</div>
                  {section.links.map((link) => (
                    <a
                      key={link.href + String(link.label)}
                      href={link.href}
                      className="flex flex-col gap-0.5 rounded-md px-2 py-1.5 transition-colors hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
                      <span className="flex items-center gap-1.5 text-sm font-medium text-fg">
                        {link.icon}
                        {link.label}
                      </span>
                      {link.description && <span className="text-xs text-fg-muted">{link.description}</span>}
                    </a>
                  ))}
                </div>
              ))}
            </div>
            {featured && <div className="w-56 shrink-0 border-l border-border-soft pl-5">{featured}</div>}
          </div>
        </div>
      )}
    </div>
  );
}
