import {useState} from 'react';
import {AppShell} from './app-shell';
import {PageHeader} from '@dovetail/blocks';
import {
  Avatar,
  Badge,
  Button,
  Card,
  SegmentedControl,
  Sparkline,
  StatCard,
  Table,
  TBody,
  TD,
  TH,
  THead,
  TR,
  Timeline,
  UsageMeter,
} from '@dovetail/ui';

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

const NAV = [
  {label: 'Overview', href: '#', active: true, icon: ICONS.overview},
  {label: 'Projects', href: '#', icon: ICONS.projects},
  {label: 'Team', href: '#', icon: ICONS.team},
  {label: 'Billing', href: '#', icon: ICONS.billing},
  {label: 'Settings', href: '#', icon: ICONS.settings},
];

const SERIES: Record<string, {data: number[]; total: string; delta: string; prev: string}> = {
  '7d': {data: [1.4, 1.5, 1.4, 1.6, 1.7, 1.6, 1.8], total: '$11.0k', delta: '+9%', prev: '$10.1k previous 7 days'},
  '30d': {data: [1.2, 1.3, 1.2, 1.4, 1.5, 1.4, 1.6, 1.5, 1.7, 1.6, 1.8, 1.9, 1.8, 2.0, 1.9, 2.1, 2.0, 2.2, 2.1, 2.3, 2.4, 2.3, 2.5, 2.4, 2.6, 2.7, 2.6, 2.8, 2.9, 3.0], total: '$48.2k', delta: '+12%', prev: '$43.1k previous 30 days'},
  '90d': {data: [0.8, 0.9, 1.0, 0.9, 1.1, 1.2, 1.1, 1.3, 1.4, 1.3, 1.5, 1.6, 1.5, 1.7, 1.8, 1.9, 1.8, 2.0, 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7, 2.8, 2.9, 3.0, 3.1, 3.2], total: '$132k', delta: '+31%', prev: '$101k previous 90 days'},
};

const STATS: {
  label: string;
  value: string;
  delta: string;
  trend: 'up' | 'down';
  /** Inverts the delta coloring — for metrics where up is bad. */
  invert?: boolean;
  tone: 'success' | 'danger';
  spark: number[];
}[] = [
  {label: 'Users', value: '8,431', delta: '+3%', trend: 'up' as const, tone: 'success' as const, spark: [6.9, 7.1, 7.0, 7.4, 7.6, 7.5, 7.9, 8.1, 8.0, 8.4]},
  {label: 'Active trials', value: '642', delta: '+18', trend: 'up' as const, tone: 'success' as const, spark: [480, 502, 495, 530, 548, 561, 590, 604, 621, 642]},
  {label: 'Churn', value: '1.8%', delta: '-0.4%', trend: 'down' as const, invert: true, tone: 'success' as const, spark: [2.6, 2.5, 2.4, 2.4, 2.2, 2.1, 2.0, 1.9, 1.9, 1.8]},
  {label: 'Open tickets', value: '23', delta: '+5', trend: 'up' as const, invert: true, tone: 'danger' as const, spark: [14, 12, 15, 13, 16, 15, 18, 17, 20, 23]},
];

const PROJECTS = [
  {name: 'Website redesign', owner: 'Dean Winchester', status: 'Live', tone: 'success' as const, updated: '2h ago'},
  {name: 'Mobile app v2', owner: 'Sam Winchester', status: 'Review', tone: 'warning' as const, updated: '5h ago'},
  {name: 'Docs refresh', owner: 'Castiel', status: 'Draft', tone: 'info' as const, updated: 'Yesterday'},
  {name: 'Billing migration', owner: 'Bobby Singer', status: 'Live', tone: 'success' as const, updated: 'Yesterday'},
  {name: 'Onboarding experiment', owner: 'Charlie Bradbury', status: 'Paused', tone: 'neutral' as const, updated: '2d ago'},
];

const ACTIVITY = [
  {id: '1', title: 'Charlie merged Onboarding experiment', time: '12m ago', tone: 'success' as const},
  {id: '2', title: 'Sam invited 3 teammates', time: '1h ago', tone: 'neutral' as const},
  {id: '3', title: 'Billing migration hit 80% complete', time: '3h ago', tone: 'accent' as const},
  {id: '4', title: 'Dean published Website redesign', time: 'Yesterday', tone: 'neutral' as const},
];

/** Analytics dashboard — sidebar shell, KPI cards with sparklines, a period-switched
 *  revenue chart, project table, and an activity/usage rail. Container-aware:
 *  layouts respond to the space they render in, not just the viewport. */
export function Dashboard({className}: DashboardProps) {
  const [period, setPeriod] = useState('30d');
  const series = SERIES[period];

  return (
    <AppShell
      className={className}
      navItems={NAV}
      crumbs={[{label: 'Workspace', href: '#'}, {label: 'Overview'}]}
      topbarActions={<Button variant="secondary" size="sm">Invite</Button>}
      sidebarFooter={
        <div className="flex flex-col gap-3 rounded-lg border border-border bg-subtle p-3">
          <UsageMeter label="Trial seats" value={14} max={20} />
          <Button size="sm" fullWidth>Upgrade to Team</Button>
        </div>
      }>
      <div className="@container flex flex-col gap-6 p-4 sm:p-6">
        <PageHeader
          title="Overview"
          description="Workspace health at a glance."
          actions={<Button size="sm">Export</Button>}
        />

        <div className="grid grid-cols-1 gap-4 @sm:grid-cols-2 @3xl:grid-cols-4">
          {STATS.map((s) => (
            <StatCard
              key={s.label}
              label={s.label}
              value={s.value}
              delta={s.delta}
              trend={s.trend}
              invertTrend={s.invert ?? false}
              footer={
                <Sparkline
                  data={s.spark}
                  width={160}
                  height={28}
                  tone={s.tone}
                  className="h-auto w-full"
                />
              }
            />
          ))}
        </div>

        <Card className="flex flex-col gap-4 p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex flex-col gap-1">
              <span className="text-sm font-medium text-fg-muted">Revenue</span>
              <div className="flex flex-wrap items-baseline gap-x-2">
                <span className="text-3xl font-semibold tabular-nums tracking-tight text-fg">{series.total}</span>
                <Badge tone="success">{series.delta}</Badge>
              </div>
              <span className="text-xs text-fg-subtle">{series.prev}</span>
            </div>
            <SegmentedControl
              aria-label="Chart period"
              size="sm"
              value={period}
              onChange={setPeriod}
              options={[
                {value: '7d', label: '7D'},
                {value: '30d', label: '30D'},
                {value: '90d', label: '90D'},
              ]}
            />
          </div>
          <Sparkline
            data={series.data}
            width={720}
            height={180}
            tone="accent"
            className="h-auto w-full"
            aria-label={`Revenue over the last ${period}`}
          />
        </Card>

        <div className="grid grid-cols-1 gap-4 @4xl:grid-cols-[2fr_1fr]">
          <Card className="p-0">
            <div className="flex items-center justify-between px-4 pt-4">
              <h2 className="text-md font-semibold text-fg">Recent projects</h2>
              <Button variant="ghost" size="sm">View all</Button>
            </div>
            <Table className="mt-3 rounded-none border-0">
              <THead>
                <TR>
                  <TH>Project</TH>
                  <TH>Status</TH>
                  <TH className="text-right">Updated</TH>
                </TR>
              </THead>
              <TBody>
                {PROJECTS.map((p) => (
                  <TR key={p.name}>
                    <TD>
                      <span className="flex flex-col">
                        <span className="font-medium text-fg">{p.name}</span>
                        <span className="text-xs text-fg-subtle">{p.owner}</span>
                      </span>
                    </TD>
                    <TD>
                      <Badge tone={p.tone}>{p.status}</Badge>
                    </TD>
                    <TD className="whitespace-nowrap text-right text-sm tabular-nums text-fg-muted">{p.updated}</TD>
                  </TR>
                ))}
              </TBody>
            </Table>
          </Card>

          <div className="flex flex-col gap-4">
            <Card className="flex flex-col gap-3 p-4">
              <h2 className="text-md font-semibold text-fg">Plan usage</h2>
              <UsageMeter label="Storage" value={7.2} max={10} unit="GB" />
              <UsageMeter label="Seats" value={14} max={20} action={<Button size="sm" variant="ghost" className="h-7 px-2 text-xs">Upgrade</Button>} />
            </Card>
            <Card className="flex flex-col gap-3 p-4">
              <h2 className="text-md font-semibold text-fg">Team activity</h2>
              <Timeline items={ACTIVITY} />
            </Card>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
