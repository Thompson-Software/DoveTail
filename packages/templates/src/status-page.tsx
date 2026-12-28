import {Badge, Timeline, UptimeBars, cn} from '@dovetail/ui';

type Status = 'up' | 'degraded' | 'down' | 'unknown';

function days(pattern: (i: number) => Status, n = 90) {
  return Array.from({length: n}, (_, i) => ({status: pattern(i)}));
}

const mostly = (downAt: number[], degradedAt: number[]) => (i: number): Status =>
  downAt.includes(i) ? 'down' : degradedAt.includes(i) ? 'degraded' : 'up';

export interface StatusPageProps {
  className?: string;
}

/** Public service status — 90-day uptime strips per service, current-state
 *  banner, incident timeline. The page your users check before they email. */
export function StatusPage({className}: StatusPageProps) {
  return (
    <div className={cn('min-h-dvh w-full bg-surface', className)}>
      <div className="mx-auto w-full max-w-3xl px-4 py-12">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-fg">Acme status</h1>
            <p className="mt-1 text-fg-muted">Updated continuously — no refresh theater required.</p>
          </div>
          <Badge tone="success" className="px-3 py-1 text-sm">All systems operational</Badge>
        </header>
        <div className="flex flex-col divide-y divide-border rounded-xl border border-border">
          {[
            {name: 'API', uptime: '99.99%', data: days(mostly([], [61]))},
            {name: 'Dashboard', uptime: '99.97%', data: days(mostly([80], [22, 23]))},
            {name: 'Webhooks', uptime: '99.91%', data: days(mostly([45], [12, 70, 71]))},
            {name: 'Email delivery', uptime: '100%', data: days(mostly([], []))},
          ].map((svc) => (
            <div key={svc.name} className="flex flex-col gap-2 px-5 py-4">
              <span className="flex items-baseline justify-between">
                <span className="font-medium text-fg">{svc.name}</span>
                <span className="text-sm tabular-nums text-fg-muted">{svc.uptime} — 90 days</span>
              </span>
              <UptimeBars
                days={svc.data}
                legend={false}
                markers={[
                  {index: 0, label: 'Oct'},
                  {index: 31, label: 'Nov'},
                  {index: 62, label: 'Dec'},
                ]}
              />
            </div>
          ))}
          <div className="flex flex-wrap gap-x-5 gap-y-1 px-5 py-3 text-xs text-fg-subtle">
            <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-success" /> up</span>
            <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-warning" /> degraded</span>
            <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-danger" /> down</span>
          </div>
        </div>
        <section className="mt-10">
          <h2 className="mb-4 text-xl font-semibold text-fg">Recent incidents</h2>
          <Timeline
            items={[
              {
                id: 'i1',
                title: 'Webhook delivery delays',
                description: 'Retries backed up for 40 minutes after a queue failover. All events delivered — nothing dropped, some merely fashionably late.',
                time: 'Dec 12 — resolved in 41 min',
                tone: 'warning',
              },
              {
                id: 'i2',
                title: 'Dashboard unavailable in EU region',
                description: 'A bad deploy took the EU edge down for 9 minutes. Rollback was automatic; the postmortem is public.',
                time: 'Nov 28 — resolved in 9 min',
                tone: 'danger',
              },
              {
                id: 'i3',
                title: 'Elevated API latency',
                description: 'p99 rose to 800ms during a storage migration. Reads stayed correct; writes queued briefly.',
                time: 'Nov 3 — resolved in 2 h',
                tone: 'warning',
              },
            ]}
          />
        </section>
      </div>
    </div>
  );
}
