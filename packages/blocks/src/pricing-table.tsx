import type {ReactNode} from 'react';
import {Button, ComparisonTable, cn} from '@dovetail/ui';

export interface PricingTableTier {
  id: string;
  name: string;
  price: ReactNode;
  period?: string;
  cta?: {label: string; href?: string};
  /** Highlights the column and lifts its CTA to primary. */
  highlighted?: boolean;
}

export interface PricingTableProps {
  tiers: PricingTableTier[];
  /** rows[featureIndex].values aligns with the tiers array order. */
  features: {label: ReactNode; values: (ReactNode | boolean)[]}[];
  caption?: ReactNode;
  /** Fired when a tier CTA without an href is clicked. */
  onSelect?: (tierId: string) => void;
  id?: string;
  className?: string;
}

/** Pricing comparison matrix — tier names, prices, and CTAs in the header
 *  row over a feature matrix. Composes `ComparisonTable`; pair with
 *  `Pricing` (cards) for the simple version. */
export function PricingTable({tiers, features, caption, onSelect, id, className}: PricingTableProps) {
  return (
    <section id={id} className={cn('flex flex-col gap-4', className)}>
      <ComparisonTable
        caption={caption}
        columns={tiers.map((tier) => ({
          id: tier.id,
          highlighted: tier.highlighted,
          label: (
            <span className="flex flex-col items-center gap-1.5 py-1">
              <span className="text-md font-semibold text-fg">{tier.name}</span>
              <span className="flex items-baseline gap-1">
                <span className="text-2xl font-bold tracking-tight text-fg">{tier.price}</span>
                {tier.period && <span className="text-sm font-normal text-fg-muted">{tier.period}</span>}
              </span>
              {tier.cta && (
                <Button
                  size="sm"
                  variant={tier.highlighted ? 'primary' : 'secondary'}
                  className="mt-1"
                  {...(tier.cta.href ? {href: tier.cta.href} : {onClick: () => onSelect?.(tier.id)})}>
                  {tier.cta.label}
                </Button>
              )}
            </span>
          ),
        }))}
        rows={features}
      />
    </section>
  );
}
