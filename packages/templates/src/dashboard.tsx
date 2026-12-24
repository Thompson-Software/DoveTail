import {AppShell} from './app-shell';
import {PageHeader, StatsRow} from '@dovetail/blocks';
import {Avatar, Badge, Button, Card, Table, TBody, TD, TH, THead, TR} from '@dovetail/ui';

export interface DashboardProps {
  className?: string;
}

const NAV = [
  {label: 'Overview', href: '#', active: true},
  {label: 'Projects', href: '#'},
  {label: 'Team', href: '#'},
  {label: 'Billing', href: '#'},
  {label: 'Settings', href: '#'},
];

const PROJECTS = [
  {name: 'Website redesign', owner: 'Ada Lovelace', status: 'Live', tone: 'success' as const},
  {name: 'Mobile app v2', owner: 'Grace Hopper', status: 'Review', tone: 'warning' as const},
  {name: 'Docs refresh', owner: 'Alan Turing', status: 'Draft', tone: 'info' as const},
  {name: 'Billing migration', owner: 'Katherine Johnson', status: 'Live', tone: 'success' as const},
];

/** Analytics dashboard — sidebar shell, page header, stat cards, project table. */
export function Dashboard({className}: DashboardProps) {
  return (
    <AppShell
      className={className}
      navItems={NAV}
      crumbs={[{label: 'Workspace', href: '#'}, {label: 'Overview'}]}
      topbarActions={<Button variant="secondary" size="sm">Invite</Button>}>
      <div className="flex flex-col gap-6 p-4 sm:p-6">
        <PageHeader
          title="Overview"
          description="Workspace health at a glance."
          actions={<Button size="sm">Export</Button>}
        />
        <StatsRow
          stats={[
            {label: 'Revenue', value: '$48.2k', delta: '+12%', deltaTone: 'positive'},
            {label: 'Users', value: '8,431', delta: '+3%', deltaTone: 'positive'},
            {label: 'Churn', value: '1.8%', delta: '-0.4%', deltaTone: 'positive'},
            {label: 'Tickets', value: '23', delta: '+5', deltaTone: 'negative'},
          ]}
        />
        <Card className="p-0">
          <div className="flex items-center justify-between px-4 pt-4">
            <h2 className="text-md font-semibold text-fg">Recent projects</h2>
            <Button variant="ghost" size="sm">View all</Button>
          </div>
          <Table className="mt-3 rounded-none border-0">
            <THead>
              <TR>
                <TH>Project</TH>
                <TH>Owner</TH>
                <TH>Status</TH>
              </TR>
            </THead>
            <TBody>
              {PROJECTS.map((p) => (
                <TR key={p.name}>
                  <TD className="font-medium">{p.name}</TD>
                  <TD>
                    <span className="flex items-center gap-2">
                      <Avatar name={p.owner} size="sm" />
                      {p.owner}
                    </span>
                  </TD>
                  <TD>
                    <Badge tone={p.tone}>{p.status}</Badge>
                  </TD>
                </TR>
              ))}
            </TBody>
          </Table>
        </Card>
      </div>
    </AppShell>
  );
}
