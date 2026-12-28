import type {ReactNode} from 'react';
import {Badge, cn} from '@dovetail/ui';

export interface ChangelogSection {
  /** Group label — "Added", "Fixed", "Changed", "Removed"… */
  label: string;
  tone?: 'accent' | 'success' | 'warning' | 'danger' | 'info' | 'neutral';
  items: ReactNode[];
}

export interface ChangelogEntryProps {
  version: ReactNode;
  date?: ReactNode;
  title?: ReactNode;
  sections: ChangelogSection[];
  className?: string;
}

const toneFallback: Record<string, ChangelogSection['tone']> = {
  added: 'success',
  fixed: 'info',
  changed: 'warning',
  improved: 'warning',
  removed: 'danger',
  deprecated: 'danger',
  security: 'accent',
};

/** Changelog entry — one versioned release-notes unit: version badge, date,
 *  and labeled item groups. Stack them for a full changelog page. */
export function ChangelogEntry({version, date, title, sections, className}: ChangelogEntryProps) {
  return (
    <article className={cn('flex flex-col gap-5', className)}>
      <header className="flex flex-wrap items-center gap-3">
        <Badge tone="accent" className="text-sm">{version}</Badge>
        {title && <h3 className="m-0 text-lg font-semibold text-fg">{title}</h3>}
        {date && <time className="text-sm text-fg-subtle">{date}</time>}
      </header>
      <div className="flex flex-col gap-4">
        {sections.map((section) => {
          const tone = section.tone ?? toneFallback[section.label.toLowerCase()] ?? 'neutral';
          return (
            <section key={section.label} className="flex flex-col gap-2">
              <Badge tone={tone} className="self-start">{section.label}</Badge>
              <ul className="m-0 flex list-none flex-col gap-1.5 p-0">
                {section.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-md text-fg">
                    <span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-full bg-fg-subtle" />
                    <span className="min-w-0 text-pretty">{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </article>
  );
}
