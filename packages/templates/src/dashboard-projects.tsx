import {useState} from 'react';
import {PageHeader} from '@dovetail/blocks';
import {
  Badge,
  Button,
  Card,
  EmptyState,
  FilterChips,
  Pagination,
  Progress,
  SearchInput,
  Table,
  TBody,
  TD,
  TH,
  THead,
  TR,
  cn,
} from '@dovetail/ui';

export interface DashboardProjectsProps {
  className?: string;
}

const PROJECTS = [
  {name: 'Website redesign', owner: 'Dean Winchester', status: 'Live', tone: 'success' as const, progress: 92, updated: '2h ago'},
  {name: 'Mobile app v2', owner: 'Sam Winchester', status: 'Review', tone: 'warning' as const, progress: 78, updated: '5h ago'},
  {name: 'Docs refresh', owner: 'Castiel', status: 'Draft', tone: 'info' as const, progress: 15, updated: 'Yesterday'},
  {name: 'Billing migration', owner: 'Bobby Singer', status: 'Live', tone: 'success' as const, progress: 80, updated: 'Yesterday'},
  {name: 'Onboarding experiment', owner: 'Charlie Bradbury', status: 'Paused', tone: 'neutral' as const, progress: 45, updated: '2d ago'},
  {name: 'API v3 rollout', owner: 'Charlie Bradbury', status: 'Live', tone: 'success' as const, progress: 67, updated: '2d ago'},
  {name: 'Dark mode audit', owner: 'Castiel', status: 'Review', tone: 'warning' as const, progress: 88, updated: '3d ago'},
  {name: 'SSO integration', owner: 'Dean Winchester', status: 'Draft', tone: 'info' as const, progress: 5, updated: '4d ago'},
  {name: 'Usage alerts', owner: 'Bobby Singer', status: 'Paused', tone: 'neutral' as const, progress: 30, updated: '1w ago'},
];

const PAGE_SIZE = 5;

/** Projects page — search + status filtering over client-side data,
 *  paginated table with progress, empty state when nothing matches. */
export function DashboardProjects({className}: DashboardProjectsProps) {
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState<string[]>(['all']);
  const [page, setPage] = useState(1);

  const counts = PROJECTS.reduce<Record<string, number>>((acc, p) => {
    acc[p.status] = (acc[p.status] ?? 0) + 1;
    return acc;
  }, {});

  const filtered = PROJECTS.filter((p) => {
    const active = status[0] ?? 'all';
    const matchesStatus = active === 'all' || p.status === active;
    const q = query.trim().toLowerCase();
    const matchesQuery = q === '' || p.name.toLowerCase().includes(q) || p.owner.toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const rows = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  return (
    <div className={cn('@container flex flex-col gap-6 p-4 sm:p-6', className)}>
      <PageHeader
        title="Projects"
        description={`${PROJECTS.length} projects across the workspace.`}
        actions={<Button size="sm">New project</Button>}
      />

      <div className="flex flex-wrap items-center gap-3">
        <SearchInput
          size="sm"
          placeholder="Search projects or people…"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setPage(1);
          }}
          onClear={() => {
            setQuery('');
            setPage(1);
          }}
          className="w-64"
          aria-label="Search projects"
        />
        <FilterChips
          selection="single"
          value={status}
          onChange={(ids) => {
            setStatus(ids.length ? ids : ['all']);
            setPage(1);
          }}
          chips={[
            {id: 'all', label: 'All', count: PROJECTS.length},
            {id: 'Live', label: 'Live', count: counts.Live},
            {id: 'Review', label: 'Review', count: counts.Review},
            {id: 'Draft', label: 'Draft', count: counts.Draft},
            {id: 'Paused', label: 'Paused', count: counts.Paused},
          ]}
        />
      </div>

      <Card className="p-0">
        {rows.length > 0 ? (
          <Table className="rounded-none border-0">
            <THead>
              <TR>
                <TH>Project</TH>
                <TH>Status</TH>
                <TH>Progress</TH>
                <TH className="text-right">Updated</TH>
              </TR>
            </THead>
            <TBody>
              {rows.map((p) => (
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
                  <TD>
                    <span className="flex items-center gap-2">
                      <Progress value={p.progress} aria-label={`${p.name} progress`} className="w-20" />
                      <span className="text-sm tabular-nums text-fg-muted">{p.progress}%</span>
                    </span>
                  </TD>
                  <TD className="whitespace-nowrap text-right text-sm tabular-nums text-fg-muted">{p.updated}</TD>
                </TR>
              ))}
            </TBody>
          </Table>
        ) : (
          <EmptyState
            className="py-12"
            title="No projects match"
            description="Try a different search or clear the status filter."
            action={
              <Button
                size="sm"
                variant="secondary"
                onClick={() => {
                  setQuery('');
                  setStatus(['all']);
                  setPage(1);
                }}>
                Clear filters
              </Button>
            }
          />
        )}
      </Card>

      {filtered.length > PAGE_SIZE && (
        <Pagination
          page={currentPage}
          totalPages={totalPages}
          onPageChange={setPage}
          aria-label="Projects pages"
        />
      )}
    </div>
  );
}
