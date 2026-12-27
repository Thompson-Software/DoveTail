import type {ReactNode} from 'react';
import {cn} from './cn';
import {HoverCard} from './hover-card';

export interface CitationSource {
  id: string | number;
  title: string;
  url?: string;
  /** Short excerpt or note shown in the hover preview and source list. */
  snippet?: string;
  /** Origin label — domain, app, document type. */
  site?: string;
}

export interface CitationProps {
  /** 1-based number shown in the marker. */
  index: number;
  source: CitationSource;
  className?: string;
}

/** Inline numbered source marker — a compact [n] in the text flow with a
 *  hover preview of the source. Links out when the source has a url. */
export function Citation({index, source, className}: CitationProps) {
  const marker = source.url ? (
    <a
      href={source.url}
      target="_blank"
      rel="noreferrer"
      aria-label={`Source ${index}: ${source.title}`}
      className={cn(
        'mx-0.5 inline-flex h-4 min-w-4 translate-y-[-2px] cursor-pointer items-center justify-center rounded-full bg-accent-soft-solid px-1 align-middle',
        'text-xs font-semibold leading-none tabular-nums text-accent-text no-underline',
        'transition hover:bg-[color-mix(in_srgb,var(--dt-accent)_18%,var(--dt-surface))] motion-reduce:transition-none',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
        className,
      )}>
      {index}
    </a>
  ) : (
    <span
      aria-label={`Source ${index}: ${source.title}`}
      className={cn(
        'mx-0.5 inline-flex h-4 min-w-4 translate-y-[-2px] items-center justify-center rounded-full bg-accent-soft-solid px-1 align-middle',
        'text-xs font-semibold leading-none tabular-nums text-accent-text',
        className,
      )}>
      {index}
    </span>
  );

  return (
    <HoverCard trigger={marker} className="w-72">
      <span className="block text-sm font-medium text-fg">{source.title}</span>
      {source.site && <span className="mt-0.5 block text-xs text-fg-subtle">{source.site}</span>}
      {source.snippet && <span className="mt-1.5 block text-sm text-fg-muted">{source.snippet}</span>}
    </HoverCard>
  );
}

export interface CitationSourcesProps {
  sources: CitationSource[];
  /** Section label above the list — pass null to hide. */
  label?: ReactNode;
  className?: string;
}

/** The numbered source list under a response — pairs with inline Citation
 *  markers in the text. */
export function CitationSources({sources, label = 'Sources', className}: CitationSourcesProps) {
  if (!sources.length) return null;
  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      {label != null && <div className="text-xs font-medium uppercase tracking-wide text-fg-subtle">{label}</div>}
      <ol className="flex flex-col gap-1">
        {sources.map((s, i) => {
          const inner = (
            <>
              <span className="flex size-4 shrink-0 items-center justify-center rounded-full bg-accent-soft-solid text-xs font-semibold leading-none tabular-nums text-accent-text">
                {i + 1}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm text-fg">{s.title}</span>
                {s.snippet && <span className="block truncate text-xs text-fg-subtle">{s.snippet}</span>}
              </span>
              {s.site && <span className="shrink-0 text-xs text-fg-subtle">{s.site}</span>}
            </>
          );
          return (
            <li key={s.id}>
              {s.url ? (
                <a
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 rounded-md px-2 py-1.5 no-underline transition hover:bg-subtle motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
                  {inner}
                </a>
              ) : (
                <div className="flex items-center gap-2 rounded-md px-2 py-1.5">{inner}</div>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
