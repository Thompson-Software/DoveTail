import type {MouseEventHandler, ReactNode} from 'react';
import {useEffect, useRef} from 'react';
import {Avatar, Breadcrumb, cn} from '@dovetail/ui';
import type {Crumb} from '@dovetail/ui';

export interface AppShellNavItem {
  label: string;
  href: string;
  active?: boolean;
  /** Leading icon — sized ~16px, inherits the item color. */
  icon?: ReactNode;
  /** Click handler — compose with preventDefault for client-side navigation. */
  onClick?: MouseEventHandler<HTMLAnchorElement>;
}

export interface AppShellProps {
  /** Brand mark in the sidebar header. */
  brand?: ReactNode;
  brandHref?: string;
  navItems?: AppShellNavItem[];
  /** Sidebar footer content (user card, upgrade prompt…). */
  sidebarFooter?: ReactNode;
  /** Breadcrumb trail in the top bar. */
  crumbs?: Crumb[];
  /** Top bar right side — actions, avatar… */
  topbarActions?: ReactNode;
  /** Signed-in user shown as the topbar avatar fallback. */
  userName?: string;
  /** When this value changes, the content column scrolls back to top —
   *  pass the active page/route key for client-side navigation. */
  scrollResetKey?: unknown;
  children: ReactNode;
  className?: string;
}

/** Application shell — sidebar nav, top bar, scrolling content column.
 *  The sidebar hides below `md`; swap in a drawer for mobile.
 *  Heights: `h-dvh` fills the viewport in a real app; `max-h-full` caps it
 *  inside fixed-height embeds (docs frames, split panes) so the sidebar
 *  footer stays reachable. */
export function AppShell({
  brand = 'Acme',
  brandHref = '/',
  navItems = [],
  sidebarFooter,
  crumbs,
  topbarActions,
  userName = 'Dean Winchester',
  scrollResetKey,
  children,
  className,
}: AppShellProps) {
  const mainRef = useRef<HTMLElement>(null);
  useEffect(() => {
    mainRef.current?.scrollTo({top: 0});
  }, [scrollResetKey]);
  return (
    <div className={cn('flex h-dvh max-h-full overflow-hidden bg-bg text-fg', className)}>
      <aside className="hidden w-52 shrink-0 flex-col border-r border-border bg-surface md:flex">
        <a
          href={brandHref}
          className="flex h-14 items-center border-b border-border-soft px-4 text-md font-bold text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent">
          {brand}
        </a>
        <nav className="flex flex-1 flex-col gap-0.5 overflow-y-auto p-2" aria-label="Workspace">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={item.onClick}
              aria-current={item.active ? 'page' : undefined}
              className={cn(
                'flex items-center gap-2.5 rounded-md px-3 py-2 text-md transition',
                item.active
                  ? 'bg-accent-soft font-medium text-accent-text'
                  : 'text-fg-muted hover:bg-subtle hover:text-fg',
              )}>
              {item.icon && <span aria-hidden="true" className="flex size-4 items-center justify-center">{item.icon}</span>}
              {item.label}
            </a>
          ))}
        </nav>
        {sidebarFooter && <div className="border-t border-border-soft p-3">{sidebarFooter}</div>}
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 shrink-0 items-center justify-between gap-4 border-b border-border-soft px-4">
          {crumbs ? <Breadcrumb items={crumbs} /> : <span />}
          <div className="flex items-center gap-3">
            {topbarActions}
            <Avatar size="sm" name={userName} />
          </div>
        </header>
        <main ref={mainRef} className="flex-1 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
