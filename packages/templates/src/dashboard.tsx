import {useState} from 'react';
import {AppShell} from './app-shell';
import type {AppShellNavItem} from './app-shell';
import {DashboardOverview} from './dashboard-overview';
import {DashboardProjects} from './dashboard-projects';
import {DashboardTeam} from './dashboard-team';
import {DashboardBilling} from './dashboard-billing';
import {DashboardSettings} from './dashboard-settings';
import {Button, UsageMeter} from '@dovetail/ui';

export interface DashboardProps {
  className?: string;
}

const ICONS = {
  overview: (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true">
      <path d="M2 2h4.5v4.5H2V2zm6.5 0H13v4.5H8.5V2zM2 8.5h4.5V13H2V8.5zm6.5 0H13V13H8.5V8.5z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
    </svg>
  ),
  projects: (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true">
      <path d="M2 3.5a1 1 0 011-1h3l1.5 2H12a1 1 0 011 1V11a1 1 0 01-1 1H3a1 1 0 01-1-1V3.5z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
    </svg>
  ),
  team: (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true">
      <path d="M5.5 7a2 2 0 100-4 2 2 0 000 4zm-4 5.5c0-1.9 1.8-3 4-3s4 1.1 4 3M10 7.5a1.75 1.75 0 100-3.5m3.5 8.5c0-1.5-1.1-2.5-2.7-2.8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  ),
  billing: (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true">
      <path d="M2 4.5a1 1 0 011-1h9a1 1 0 011 1v6a1 1 0 01-1 1H3a1 1 0 01-1-1v-6zm0 2h11M4.5 9.5h2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  ),
  settings: (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true">
      <path d="M7.5 9.5a2 2 0 100-4 2 2 0 000 4z" stroke="currentColor" strokeWidth="1.3" />
      <path d="M12.4 9.2l.9.7-.9 1.5-1-.3a4.7 4.7 0 01-1.1.7l-.3 1.1H8.2l-.3-1.1a4.7 4.7 0 01-1.1-.7l-1 .3-.9-1.5.9-.7a4.6 4.6 0 010-1.4l-.9-.7.9-1.5 1 .3a4.7 4.7 0 011.1-.7l.3-1.1h1.8l.3 1.1a4.7 4.7 0 011.1.7l1-.3.9 1.5-.9.7a4.6 4.6 0 010 1.4z" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round" />
    </svg>
  ),
};

const PAGES = [
  {id: 'overview', label: 'Overview', icon: ICONS.overview, Component: DashboardOverview},
  {id: 'projects', label: 'Projects', icon: ICONS.projects, Component: DashboardProjects},
  {id: 'team', label: 'Team', icon: ICONS.team, Component: DashboardTeam},
  {id: 'billing', label: 'Billing', icon: ICONS.billing, Component: DashboardBilling},
  {id: 'settings', label: 'Settings', icon: ICONS.settings, Component: DashboardSettings},
] as const;

type PageId = (typeof PAGES)[number]['id'];

/** Multi-page workspace app — five real pages behind one sidebar, navigated
 *  entirely client-side: the shell owns navigation state, each page is a
 *  self-contained composition you can copy on its own. In a real app, swap
 *  the `useState` switch for your router — the pages don't change.
 *
 *  Pages: Overview (KPIs, revenue chart, activity), Projects (search +
 *  filter + pagination), Team (roster, invite link, revocable invites),
 *  Billing (plan, usage, invoices), Settings (forms, danger zone). */
export function Dashboard({className}: DashboardProps) {
  const [page, setPage] = useState<PageId>('overview');
  const current = PAGES.find((p) => p.id === page) ?? PAGES[0];

  const navItems: AppShellNavItem[] = PAGES.map((p) => ({
    label: p.label,
    href: `#/${p.id}`,
    icon: p.icon,
    active: p.id === page,
    onClick: (e) => {
      // State-driven for the demo — replace with your router's navigation.
      e.preventDefault();
      setPage(p.id);
    },
  }));

  return (
    <AppShell
      className={className}
      navItems={navItems}
      scrollResetKey={page}
      crumbs={[{label: 'Workspace', href: '#'}, {label: current.label}]}
      topbarActions={<Button variant="secondary" size="sm">Invite</Button>}
      sidebarFooter={
        <div className="flex flex-col gap-3 rounded-lg border border-border bg-subtle p-3">
          <UsageMeter label="Trial seats" value={14} max={20} />
          <Button size="sm" fullWidth>Upgrade to Team</Button>
        </div>
      }>
      <current.Component />
    </AppShell>
  );
}
