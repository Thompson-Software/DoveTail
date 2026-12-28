import {
  ActivityHeatmap,
  AreaChart,
  BarChart,
  DonutChart,
  StatCard,
  cn,
} from '@dovetail/ui';

export interface MetricsReportPageProps {
  className?: string;
}

/** Chart-heavy analytics — KPI row up top, trends and composition below.
 *  Every number is dummy data shaped like real telemetry. */
export function MetricsReportPage({className}: MetricsReportPageProps) {
  const weeks = Array.from({length: 26}, (_, w) =>
    Array.from({length: 7}, (_, d) => Math.max(0, Math.round(12 + 9 * Math.sin((w * 7 + d) / 6) + (d < 5 ? 6 : -4) + ((w * 7 + d) % 5)))),
  );
  return (
    <div className={cn('min-h-dvh w-full bg-subtle', className)}>
      <div className="mx-auto w-full max-w-5xl px-4 py-8">
        <header className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-fg">December report</h1>
            <p className="mt-1 text-sm text-fg-muted">Product telemetry, Dec 1 – Dec 28</p>
          </div>
          <span className="text-xs text-fg-subtle">Generated just now · data is a demo</span>
        </header>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard label="Active users" value="8,412" delta="+12%" trend="up" />
          <StatCard label="Conversion" value="3.8%" delta="+0.4pt" trend="up" />
          <StatCard label="Churn" value="1.1%" delta="-0.3pt" trend="down" invertTrend />
          <StatCard label="Revenue" value="$84.2k" delta="+9%" trend="up" />
        </div>
        <div className="mt-6 grid gap-6 lg:grid-cols-5">
          <section className="rounded-xl border border-border bg-surface p-5 shadow-card lg:col-span-3">
            <h2 className="mb-4 text-base font-semibold text-fg">Signups vs activations</h2>
            <AreaChart
              height={220}
              xLabels={['W1', 'W2', 'W3', 'W4']}
              series={[
                {name: 'Signups', data: [412, 486, 502, 611]},
                {name: 'Activations', data: [288, 301, 390, 438]},
              ]}
            />
          </section>
          <section className="rounded-xl border border-border bg-surface p-5 shadow-card lg:col-span-2">
            <h2 className="mb-4 text-base font-semibold text-fg">Plan mix</h2>
            <DonutChart
              centerValue="8.4k"
              centerLabel="subscribers"
              segments={[
                {label: 'Free', value: 5100},
                {label: 'Pro', value: 2610},
                {label: 'Team', value: 590},
                {label: 'Enterprise', value: 112},
              ]}
            />
          </section>
        </div>
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <section className="rounded-xl border border-border bg-surface p-5 shadow-card">
            <h2 className="mb-4 text-base font-semibold text-fg">Weekly active teams</h2>
            <BarChart
              height={200}
              xLabels={['Oct', 'Nov', 'Dec']}
              series={[{name: 'Teams', data: [1180, 1342, 1509]}]}
            />
          </section>
          <section className="rounded-xl border border-border bg-surface p-5 shadow-card">
            <h2 className="mb-4 text-base font-semibold text-fg">Usage intensity — 26 weeks</h2>
            <ActivityHeatmap
              data={weeks}
              months={[
                {week: 0, label: 'Jul'},
                {week: 9, label: 'Sep'},
                {week: 18, label: 'Nov'},
                {week: 24, label: 'Dec'},
              ]}
            />
          </section>
        </div>
      </div>
    </div>
  );
}
