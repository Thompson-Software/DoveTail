import {useState} from 'react';
import {
  AgentInbox,
  Badge,
  Button,
  CostEstimate,
  RunCard,
  StatCard,
  ToolCall,
  cn,
} from '@dovetail/ui';

export interface AgentConsolePageProps {
  className?: string;
}

/** Agent supervision surface — what needs a human, what ran, what it cost.
 *  The inbox leads because blocked agents burn money; the run history and
 *  cost overview follow. */
export function AgentConsolePage({className}: AgentConsolePageProps) {
  const [inbox, setInbox] = useState([
    {id: 'a1', title: 'Deploy to production?', detail: 'Staging passed 42 checks; the diff touches billing.', agent: 'release-agent', urgency: 'high' as const, time: '4m ago'},
    {id: 'a2', title: 'Pick a migration strategy', detail: 'Two viable paths for the sessions table — trade-offs attached.', agent: 'migration-agent', urgency: 'normal' as const, time: '22m ago'},
  ]);
  const resolve = (id: string) => setInbox((xs) => xs.filter((x) => x.id !== id));
  return (
    <div className={cn('min-h-dvh w-full bg-subtle', className)}>
      <div className="mx-auto w-full max-w-5xl px-4 py-8">
        <header className="mb-6">
          <h1 className="text-2xl font-bold tracking-tight text-fg">Agent console</h1>
          <p className="mt-1 text-sm text-fg-muted">Supervise first. The agents can wait; the bill cannot.</p>
        </header>
        <div className="grid gap-4 sm:grid-cols-3">
          <StatCard label="Runs today" value="1,284" delta="+8%" trend="up" />
          <StatCard label="Spend today" value="$41.20" delta="-12%" trend="down" invertTrend />
          <StatCard label="Awaiting you" value={inbox.length} delta={inbox.length > 0 ? 'blocking' : 'clear'} trend={inbox.length > 0 ? 'neutral' : 'up'} />
        </div>
        <div className="mt-6">
          <AgentInbox
            title={`${inbox.length} need${inbox.length === 1 ? 's' : ''} you`}
            emptyTitle="Inbox zero"
            emptyDescription="Nothing is blocked — the agents are coping without you."
            items={inbox.map((item) => ({
              ...item,
              actions: (
                <span className="flex gap-2">
                  <Button size="sm" onClick={() => resolve(item.id)}>Approve</Button>
                  <Button size="sm" variant="secondary" onClick={() => resolve(item.id)}>Deny</Button>
                </span>
              ),
            }))}
          />
        </div>
        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <div className="flex flex-col gap-3 lg:col-span-2">
            <h2 className="text-base font-semibold text-fg">Recent runs</h2>
            <RunCard
              title="Migrate sessions table to the new schema"
              status="done"
              agent="migration-agent"
              duration="4m 12s"
              cost="$0.86"
              steps={9}>
              <ToolCall
                name="read_schema"
                status="done"
                summary="Inspected current sessions layout"
                duration="1.2s"
              />
              <ToolCall
                name="apply_migration"
                status="done"
                summary="Rewrote 2.1M rows in batches"
                duration="3m 48s"
              />
            </RunCard>
            <RunCard
              title="Nightly dependency audit"
              status="running"
              agent="maintenance-agent"
              duration="1m 5s so far"
              steps={4}>
              <ToolCall name="scan_lockfile" status="done" summary="1,412 deps scanned" duration="40s" />
              <ToolCall name="check_advisories" status="running" summary="Matching against advisory DB" />
            </RunCard>
            <RunCard title="Generate release notes" status="error" agent="release-agent" duration="22s" cost="$0.03" steps={2}>
              <ToolCall name="read_changelog" status="error" summary="Changelog is empty — nothing to summarize" duration="1s" />
            </RunCard>
          </div>
          <div className="flex flex-col gap-3">
            <h2 className="text-base font-semibold text-fg">Cost overview</h2>
            <CostEstimate
              tokens={2840000}
              duration="across 1,284 runs"
              cost="$41.20"
              note="Today so far. The heavy tail is migration batches — they read everything."
            />
            <div className="rounded-lg border border-border bg-surface p-4">
              <span className="flex items-center justify-between">
                <span className="text-sm font-medium text-fg">Budget guardrail</span>
                <Badge tone="success">on track</Badge>
              </span>
              <p className="mt-1.5 text-xs text-fg-subtle">$41.20 of $150 daily cap — alerts at 80%.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
