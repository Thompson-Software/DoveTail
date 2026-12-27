import type {ReactNode} from 'react';
import {Card, cn} from '@dovetail/ui';

export interface Stat {
  label: ReactNode;
  value: ReactNode;
  /** e.g. "+12%" — rendered muted next to the value. */
  delta?: ReactNode;
  deltaTone?: 'positive' | 'negative' | 'neutral';
  hint?: ReactNode;
}

export interface StatsRowProps {
  stats: Stat[];
  className?: string;
}

const deltaTone: Record<NonNullable<Stat['deltaTone']>, string> = {
  positive: 'text-success-text',
  negative: 'text-danger-text',
  neutral: 'text-fg-muted',
};

/** Dashboard stat cards — label, big value, optional delta. */
export function StatsRow({stats, className}: StatsRowProps) {
  return (
    <div className={cn('grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4', className)}>
      {stats.map((stat, i) => (
        <Card key={i} className="flex flex-col gap-1 p-5">
          <span className="text-sm text-fg-muted">{stat.label}</span>
          <span className="flex flex-wrap items-baseline gap-x-2">
            <span className="text-3xl font-bold tracking-tight text-fg">{stat.value}</span>
            {stat.delta && (
              <span className={cn('text-sm font-medium', deltaTone[stat.deltaTone ?? 'neutral'])}>
                {stat.delta}
              </span>
            )}
          </span>
          {stat.hint && <span className="text-sm text-fg-subtle">{stat.hint}</span>}
        </Card>
      ))}
    </div>
  );
}
