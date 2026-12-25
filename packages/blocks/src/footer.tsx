import type {ReactNode} from 'react';
import {cn} from '@dovetail/ui';

export interface FooterColumn {
  title: string;
  links: {label: string; href: string}[];
}

export interface FooterProps {
  brand: ReactNode;
  tagline?: ReactNode;
  columns?: FooterColumn[];
  /** Bottom bar content (copyright, status, legal links…). */
  bottom?: ReactNode;
  className?: string;
}

/** Site footer — brand + link columns + bottom bar. */
export function Footer({brand, tagline, columns = [], bottom, className}: FooterProps) {
  return (
    <footer className={cn('border-t border-border bg-surface', className)}>
      <div className="mx-auto max-w-5xl px-4 py-12">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div className="col-span-2 flex flex-col gap-3 md:col-span-1">
            <span className="text-lg font-semibold text-fg">{brand}</span>
            {tagline && <p className="max-w-xs text-md text-fg-muted">{tagline}</p>}
          </div>
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title} className="flex flex-col gap-2">
              <h3 className="text-sm font-semibold text-fg">{col.title}</h3>
              <ul className="m-0 list-none p-0 flex flex-col gap-1.5">
                {col.links.map((link, i) => (
                  <li key={i}>
                    <a
                      href={link.href}
                      className="text-md text-fg-muted transition hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        {bottom && (
          <div className="mt-10 border-t border-border-soft pt-6 text-sm text-fg-subtle">
            {bottom}
          </div>
        )}
      </div>
    </footer>
  );
}
