import type {ReactNode} from 'react';
import {cn} from '@dovetail/ui';

export interface LogoItem {
  /** Text wordmark — rendered in muted type. Pass a full ReactNode for custom
   *  SVG marks. Ignored when `src` is set. */
  label?: ReactNode;
  /** Logo image URL — rendered at fixed height with grayscale treatment that
   *  lifts on hover. Takes precedence over `label`. */
  src?: string;
  /** Alt text for image logos — use the company name. */
  alt?: string;
  href?: string;
}

export interface LogoCloudProps {
  /** Optional heading above the row ("Trusted by…"). */
  title?: ReactNode;
  logos: LogoItem[];
  className?: string;
}

/** Logo cloud — muted wordmarks that brighten on hover. Render real customer
 *  or integration logos; grayscale treatment keeps the row quiet. */
export function LogoCloud({title, logos, className}: LogoCloudProps) {
  return (
    <section className={cn('px-4 py-12', className)}>
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-8">
        {title && <p className="text-sm font-medium text-fg-subtle">{title}</p>}
        <ul className="m-0 flex list-none flex-wrap items-center justify-center gap-x-10 gap-y-6 p-0">
          {logos.map((logo, i) => {
            const inner = logo.src ? (
              <img
                src={logo.src}
                alt={logo.alt ?? ''}
                className="block h-6 w-auto opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0"
              />
            ) : (
              <span className="text-xl font-bold leading-none tracking-tight text-fg-subtle opacity-70 transition hover:text-fg hover:opacity-100">
                {logo.label}
              </span>
            );
            return (
              // flex items-center on the item itself: without it the logo rides
              // the inline baseline and the line-box strut pushes images ~4px
              // above center while text stays centered — the row looks broken.
              <li key={i} className="flex items-center">
                {logo.href ? (
                  <a
                    href={logo.href}
                    className="flex items-center rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
                    {inner}
                  </a>
                ) : (
                  inner
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
