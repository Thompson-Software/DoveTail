import {useState} from 'react';
import {AppShell} from './app-shell';
import {EmptyState, PageHeader} from '@dovetail/blocks';
import {
  Avatar,
  Badge,
  Button,
  Card,
  Input,
  Pagination,
  Select,
  Table,
  TBody,
  TD,
  TH,
  THead,
  TR,
} from '@dovetail/ui';

export interface DataTablePageProps {
  className?: string;
}

const NAV = [
  {label: 'Overview', href: '#'},
  {label: 'Projects', href: '#'},
  {label: 'Customers', href: '#', active: true},
  {label: 'Billing', href: '#'},
  {label: 'Settings', href: '#'},
];

const ROWS = [
  {name: 'Acme Corp', plan: 'Enterprise', mrr: '$1,240', status: 'Active', tone: 'success' as const, owner: 'Ada Lovelace'},
  {name: 'Northwind', plan: 'Pro', mrr: '$420', status: 'Active', tone: 'success' as const, owner: 'Grace Hopper'},
  {name: 'Globex', plan: 'Pro', mrr: '$380', status: 'Trial', tone: 'warning' as const, owner: 'Alan Turing'},
  {name: 'Initech', plan: 'Starter', mrr: '$0', status: 'Churned', tone: 'danger' as const, owner: 'Katherine Johnson'},
  {name: 'Umbrella', plan: 'Team', mrr: '$890', status: 'Active', tone: 'success' as const, owner: 'Dorothy Vaughan'},
];

/** Data table page — toolbar with search + filters, dense table,
 *  pagination footer, empty state when filters match nothing. */
export function DataTablePage({className}: DataTablePageProps) {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const filtered = ROWS.filter((r) => r.name.toLowerCase().includes(query.toLowerCase()));

  return (
    <AppShell
      className={className}
      navItems={NAV}
      crumbs={[{label: 'Workspace', href: '#'}, {label: 'Customers'}]}
      topbarActions={<Button size="sm">Add customer</Button>}>
      <div className="flex flex-col gap-6 p-4 sm:p-6">
        <PageHeader
          title="Customers"
          description="Every account, plan, and monthly recurring revenue."
        />

        <Card className="flex flex-col gap-4 p-4">
          <div className="flex flex-wrap items-center gap-3">
            <div className="min-w-48 flex-1">
              <Input
                aria-label="Search customers"
                placeholder="Search customers…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <Select aria-label="Filter by status" defaultValue="all" className="w-36">
              <option value="all">All statuses</option>
              <option value="active">Active</option>
              <option value="trial">Trial</option>
              <option value="churned">Churned</option>
            </Select>
            <Select aria-label="Filter by plan" defaultValue="all" className="w-32">
              <option value="all">All plans</option>
              <option value="starter">Starter</option>
              <option value="pro">Pro</option>
              <option value="team">Team</option>
              <option value="enterprise">Enterprise</option>
            </Select>
          </div>

          {filtered.length === 0 ? (
            <EmptyState
              title="No customers found"
              description={`Nothing matches “${query}”. Try a different search.`}
              action={<Button size="sm" variant="secondary" onClick={() => setQuery('')}>Clear search</Button>}
            />
          ) : (
            <>
              <Table>
                <THead>
                  <TR>
                    <TH>Customer</TH>
                    <TH>Plan</TH>
                    <TH>MRR</TH>
                    <TH>Owner</TH>
                    <TH>Status</TH>
                  </TR>
                </THead>
                <TBody>
                  {filtered.map((r) => (
                    <TR key={r.name}>
                      <TD className="font-medium">{r.name}</TD>
                      <TD className="text-fg-muted">{r.plan}</TD>
                      <TD>{r.mrr}</TD>
                      <TD>
                        <span className="flex items-center gap-2">
                          <Avatar name={r.owner} size="sm" />
                          {r.owner}
                        </span>
                      </TD>
                      <TD>
                        <Badge tone={r.tone}>{r.status}</Badge>
                      </TD>
                    </TR>
                  ))}
                </TBody>
              </Table>
              <div className="flex items-center justify-between">
                <span className="text-sm text-fg-subtle">
                  {filtered.length} of {ROWS.length} customers
                </span>
                <Pagination page={page} totalPages={4} onPageChange={setPage} />
              </div>
            </>
          )}
        </Card>
      </div>
    </AppShell>
  );
}
