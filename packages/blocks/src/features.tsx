import type {ReactNode} from 'react';
import {cn} from '@dovetail/ui';

export type FeatureTone = 'accent' | 'success' | 'warning' | 'info' | 'neutral';

export interface FeatureItem {
  icon?: ReactNode;
  title: ReactNode;
  description: ReactNode;
  /** Icon chip color — defaults to accent. */
  tone?: FeatureTone;
}

export interface FeaturesProps {
  title?: ReactNode;
  subtitle?: ReactNode;
  items: FeatureItem[];
  /** Grid columns at lg — 2 or 3 reads best. */
  columns?: 2 | 3 | 4;
  /** Anchor target for nav links (#features). */
  id?: string;
  className?: string;
}

const colClass = {
  2: 'sm:grid-cols-2',
  3: 'sm:grid-cols-2 lg:grid-cols-3',
  4: 'sm:grid-cols-2 lg:grid-cols-4',
} as const;

const toneClass: Record<FeatureTone, string> = {
  accent: 'bg-accent-soft text-accent-text',
  success: 'bg-success-soft text-success-text',
  warning: 'bg-warning-soft text-warning-text',
  info: 'bg-info-soft text-info-text',
  neutral: 'bg-subtle text-fg-muted',
};

/** Feature grid — icon + title + description cards. */
export function Features({title, subtitle, items, columns = 3, id, className}: FeaturesProps) {
  return (
    <section id={id} className={cn('px-4 py-16', className)}>
      <div className="mx-auto max-w-5xl">
        {(title || subtitle) && (
          <div className="mb-10 flex max-w-2xl flex-col gap-3">
            {title && (
              <h2 className="text-balance text-3xl font-bold tracking-tight text-fg">
                {title}
              </h2>
            )}
            {subtitle && <p className="text-pretty text-lg text-fg-muted">{subtitle}</p>}
          </div>
        )}
        <div className={cn('grid grid-cols-1 gap-6', colClass[columns])}>
          {items.map((item, i) => (
            <div
              key={i}
              className="flex flex-col gap-2 rounded-lg border border-border bg-surface p-5 shadow-xs">
              {item.icon && (
                <span
                  className={cn(
                    'mb-1 flex size-9 items-center justify-center rounded-md',
                    toneClass[item.tone ?? 'accent'],
                  )}>
                  {item.icon}
                </span>
              )}
              <h3 className="text-md font-semibold text-fg">{item.title}</h3>
              <p className="text-pretty text-md text-fg-muted">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
