import type {ReactNode} from 'react';
import {cn} from '@dovetail/ui';

export interface CtaBannerProps {
  title: ReactNode;
  subtitle?: ReactNode;
  /** CTAs — typically Buttons. The band uses the inverse surface, so prefer
   *  `primary`/`secondary` variants; `ghost` inherits page foreground and can
   *  lose contrast here. */
  actions?: ReactNode;
  className?: string;
}

/** Closing call-to-action band — inverse surface so it reads as a destination,
 *  not just another section. Tokens keep it correct in both themes. */
export function CtaBanner({title, subtitle, actions, className}: CtaBannerProps) {
  return (
    <section className={cn('px-4 py-16', className)}>
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col items-center gap-5 rounded-2xl bg-inverse px-6 py-14 text-center text-inverse-fg sm:px-12">
          <h2 className="text-balance max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
            {title}
          </h2>
          {subtitle && (
            <p className="max-w-xl text-pretty text-lg opacity-80">{subtitle}</p>
          )}
          {actions && (
            <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
              {actions}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
