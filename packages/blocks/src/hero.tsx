import type {ReactNode} from 'react';
import {cn} from '@dovetail/ui';

export interface HeroProps {
  eyebrow?: ReactNode;
  title: ReactNode;
  subtitle?: ReactNode;
  /** Primary/secondary CTAs. */
  actions?: ReactNode;
  /** Optional visual under the copy (screenshot, component collage…). */
  visual?: ReactNode;
  align?: 'center' | 'left';
  className?: string;
}

/** Marketing hero — eyebrow, headline, subcopy, CTAs, optional visual. */
export function Hero({
  eyebrow,
  title,
  subtitle,
  actions,
  visual,
  align = 'center',
  className,
}: HeroProps) {
  const centered = align === 'center';
  return (
    <section className={cn('px-4 py-16 sm:py-24', className)}>
      <div
        className={cn(
          'mx-auto flex max-w-3xl flex-col gap-6',
          centered ? 'items-center text-center' : 'items-start text-left',
        )}>
        {eyebrow && (
          <span className="rounded-full bg-accent-soft px-3 py-1 text-sm font-medium text-accent-text">
            {eyebrow}
          </span>
        )}
        <h1 className="text-balance text-5xl font-bold tracking-tight text-fg sm:text-6xl">
          {title}
        </h1>
        {subtitle && (
          <p className="max-w-2xl text-pretty text-xl text-fg-muted">{subtitle}</p>
        )}
        {actions && <div className="flex flex-wrap items-center gap-3">{actions}</div>}
      </div>
      {visual && <div className="mx-auto mt-12 max-w-4xl">{visual}</div>}
    </section>
  );
}
