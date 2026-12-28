import {ChangelogEntry} from '@dovetail/blocks';
import {cn} from '@dovetail/ui';

export interface ChangelogPageProps {
  className?: string;
}

/** Release-notes page — versioned entries down a spine. Copy the file,
 *  replace the entries, ship your changelog the day you ship the feature. */
export function ChangelogPage({className}: ChangelogPageProps) {
  return (
    <div className={cn('min-h-dvh w-full bg-surface', className)}>
      <div className="mx-auto w-full max-w-2xl px-4 py-12 sm:py-16">
        <header className="mb-10">
          <h1 className="text-3xl font-bold tracking-tight text-fg">Changelog</h1>
          <p className="mt-2 text-fg-muted">What shipped, when, and what it means for you.</p>
        </header>
        <div className="flex flex-col gap-10 border-l-2 border-border pl-6 sm:pl-8">
          <ChangelogEntry
            version="v2.4"
            date="December 2025"
            title="Keyboard-first everything"
            sections={[
              {
                tone: 'accent',
                label: 'Added',
                items: [
                  'Full keyboard parity on drag interactions — every pointer gesture now has a key sequence',
                  'Command palette recency ranking that learns per workspace',
                ],
              },
              {
                tone: 'success',
                label: 'Improved',
                items: ['Table rendering is 40% faster past 1,000 rows — yes, we measured'],
              },
              {
                tone: 'warning',
                label: 'Fixed',
                items: ['Timezone picker no longer believes in the twenty-fifth hour'],
              },
            ]}
          />
          <ChangelogEntry
            version="v2.3"
            date="November 2025"
            title="The quiet release"
            sections={[
              {
                tone: 'success',
                label: 'Improved',
                items: [
                  'Dark-mode contrast raised across muted text — passes WCAG AA everywhere',
                  'Reduced-motion users get instant transitions instead of none at all',
                ],
              },
              {
                tone: 'warning',
                label: 'Fixed',
                items: ['Mobile nav no longer closes when you scroll the page behind it'],
              },
            ]}
          />
          <ChangelogEntry
            version="v2.2"
            date="October 2025"
            title="Integrations, round one"
            sections={[
              {
                tone: 'accent',
                label: 'Added',
                items: ['GitHub sync — issues in, status out', 'Slack notifications with per-channel routing'],
              },
              {
                tone: 'neutral',
                label: 'Deprecated',
                items: ['The legacy webhook format retires in March — migration guide included'],
              },
            ]}
          />
        </div>
      </div>
    </div>
  );
}
