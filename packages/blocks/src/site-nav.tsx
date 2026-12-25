import {useId, useState, type ReactNode} from 'react';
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

function MenuIcon({open}: {open: boolean}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      className="size-5">
      {open ? (
        <>
          <path d="m5 5 10 10" />
          <path d="m15 5-10 10" />
        </>
      ) : (
        <>
          <path d="M3 6h14" />
          <path d="M3 10h14" />
          <path d="M3 14h14" />
        </>
      )}
    </svg>
  );
}

/** Marketing/site navigation — sticky, blurred, token-driven. Links collapse
 *  into a disclosure menu on small screens; supply `actions` for the CTA. */
export function SiteNav({brand, brandHref = '/', links = [], actions, className}: SiteNavProps) {
  const [open, setOpen] = useState(false);
  const menuId = useId();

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
        <div className="flex items-center gap-2">
          {actions}
          {links.length > 0 && (
            <button
              type="button"
              aria-expanded={open}
              aria-controls={menuId}
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((v) => !v)}
              className="rounded-md p-2 text-fg-muted transition hover:bg-subtle hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent md:hidden">
              <MenuIcon open={open} />
            </button>
          )}
        </div>
      </div>
      {open && (
        <nav
          id={menuId}
          aria-label="Primary mobile"
          className="border-t border-border-soft px-4 py-3 md:hidden">
          <ul className="m-0 list-none p-0 flex flex-col">
            {links.map((link, i) => (
              <li key={i}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-md px-3 py-2.5 text-md font-medium text-fg transition hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
