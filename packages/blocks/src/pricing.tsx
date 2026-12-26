import type {ReactNode} from 'react';
import {Badge, Button, Card, cn} from '@dovetail/ui';

export interface PricingTier {
  name: string;
  price: ReactNode;
  period?: string;
  description?: ReactNode;
  features: ReactNode[];
  cta?: {label: string; href?: string};
  highlighted?: boolean;
}

export interface PricingProps {
  title?: ReactNode;
  subtitle?: ReactNode;
  tiers: PricingTier[];
  /** Anchor target for nav links (#pricing). */
  id?: string;
  className?: string;
}

/** Pricing tiers — one highlighted card carries the accent treatment. */
export function Pricing({title, subtitle, tiers, id, className}: PricingProps) {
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
        <div
          className={cn(
            'grid grid-cols-1 gap-6',
            tiers.length === 2 && 'sm:grid-cols-2',
            tiers.length >= 3 && 'sm:grid-cols-2 lg:grid-cols-3',
          )}>
          {tiers.map((tier) => (
            <Card
              key={tier.name}
              className={cn(
                'flex flex-col gap-4 p-6',
                tier.highlighted && 'border-accent lg:-translate-y-2',
              )}>
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-lg font-semibold text-fg">{tier.name}</h3>
                {tier.highlighted && <Badge tone="accent">Popular</Badge>}
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-bold tracking-tight text-fg">{tier.price}</span>
                {tier.period && <span className="text-md text-fg-muted">{tier.period}</span>}
              </div>
              {tier.description && <p className="text-md text-fg-muted">{tier.description}</p>}
              <ul className="m-0 list-none p-0 flex flex-col gap-2 text-md text-fg">
                {tier.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="flex h-6 shrink-0 items-center">
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 16 16"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="size-4 text-success">
                        <path d="m3 8.5 3.5 3.5L13 5" />
                      </svg>
                    </span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              {tier.cta && (
                <Button
                  href={tier.cta.href}
                  variant={tier.highlighted ? 'primary' : 'secondary'}
                  className="mt-auto">
                  {tier.cta.label}
                </Button>
              )}
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
