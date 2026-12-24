import type {ReactNode} from 'react';
import {cn} from '@dovetail/ui';

export interface NavLink {
  label: string;
  href: string;
}

export interface SiteNavProps {
  /** Brand mark — usually a logo image or wordmark. */
  brand: ReactNode;
  brandHref?: string;
  links?: NavLink[];
  /** Right-side actions (buttons, avatar menu…). */
  actions?: ReactNode;
  className?: string;
}

/** Marketing/site navigation — sticky, blurred, token-driven. Links collapse
 *  on small screens; supply `actions` for the CTA. */
export function SiteNav({brand, brandHref = '/', links = [], actions, className}: SiteNavProps) {
  return (
    <header
      className={cn(
        'sticky top-0 z-(--dt-z-sticky) border-b border-border-soft bg-bg/80 backdrop-blur',
        className,
      )}>
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 px-4">
        <a
          href={brandHref}
          className="flex items-center gap-2 text-lg font-semibold text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm">
          {brand}
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {links.map((link, i) => (
            <a
              key={i}
              href={link.href}
              className="rounded-md px-3 py-1.5 text-md text-fg-muted transition hover:bg-subtle hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
              {link.label}
            </a>
          ))}
        </nav>
        {actions && <div className="flex items-center gap-2">{actions}</div>}
      </div>
    </header>
  );
}

