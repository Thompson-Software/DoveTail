import {useState} from 'react';
import {ExpandingSearch, ScrollspyToc, SidebarNav, cn} from '@dovetail/ui';

export interface DocsPortalPageProps {
  className?: string;
}

/** Documentation layout — section sidebar left, article center, scrollspy
 *  table-of-contents right. The shape every knowledge base converges on. */
export function DocsPortalPage({className}: DocsPortalPageProps) {
  const [page, setPage] = useState('install');
  return (
    <div className={cn('min-h-dvh w-full bg-surface', className)}>
      <header className="sticky top-0 z-10 flex h-14 items-center justify-between gap-4 border-b border-border bg-surface px-4 sm:px-6">
        <span className="flex items-center gap-2">
          <span className="flex size-7 items-center justify-center rounded-md bg-fg text-sm font-bold text-surface">A</span>
          <span className="font-semibold text-fg">Acme Docs</span>
        </span>
        <ExpandingSearch placeholder="Search the docs…" aria-label="Search the docs" collapsed />
      </header>
      <div className="mx-auto flex w-full max-w-6xl gap-8 px-4 sm:px-6">
        <aside className="sticky top-14 hidden h-[calc(100dvh-3.5rem)] w-56 shrink-0 overflow-y-auto py-6 md:block">
          <SidebarNav
            value={page}
            onChange={setPage}
            aria-label="Documentation sections"
            sections={[
              {
                id: 'start',
                label: 'Getting started',
                items: [
                  {id: 'install', label: 'Installation'},
                  {id: 'quickstart', label: 'Quickstart'},
                  {id: 'concepts', label: 'Core concepts'},
                ],
              },
              {
                id: 'guides',
                label: 'Guides',
                items: [
                  {id: 'theming', label: 'Theming'},
                  {id: 'deploy', label: 'Deployment'},
                  {id: 'migrate', label: 'Migration'},
                ],
              },
            ]}
          />
        </aside>
        <main className="min-w-0 flex-1 py-8">
          <article className="flex max-w-prose flex-col gap-4">
            <h1 className="text-3xl font-bold tracking-tight text-fg">Installation</h1>
            <p className="text-fg-muted">
              One package, zero configuration decisions you have to defend later. This page
              is the demo article — the sidebar switches state, the right rail tracks your scroll.
            </p>
            <h2 id="requirements" className="mt-6 scroll-mt-20 text-xl font-semibold text-fg">Requirements</h2>
            <p className="text-fg-muted">
              A runtime released this decade and a package manager. Both are negotiable;
              everything else is handled for you.
            </p>
            <h2 id="install" className="mt-6 scroll-mt-20 text-xl font-semibold text-fg">Install the package</h2>
            <p className="text-fg-muted">
              The install command copies cleanly — one line, no flags to forget. Peers are
              detected and reported instead of failing mysteriously at runtime.
            </p>
            <h2 id="verify" className="mt-6 scroll-mt-20 text-xl font-semibold text-fg">Verify it worked</h2>
            <p className="text-fg-muted">
              Render one component. If it looks designed instead of default, everything is
              wired. If it looks default, the tokens stylesheet is missing — that is always
              the answer, and it is always the first thing we ask.
            </p>
            <h2 id="next" className="mt-6 scroll-mt-20 text-xl font-semibold text-fg">Next steps</h2>
            <p className="text-fg-muted">
              The quickstart builds a small screen end-to-end in about five minutes and
              touches every layer you will actually use.
            </p>
          </article>
        </main>
        <aside className="sticky top-14 hidden h-[calc(100dvh-3.5rem)] w-44 shrink-0 overflow-y-auto py-8 lg:block">
          <ScrollspyToc
            aria-label="On this page"
            items={[
              {id: 'requirements', label: 'Requirements'},
              {id: 'install', label: 'Install the package'},
              {id: 'verify', label: 'Verify it worked'},
              {id: 'next', label: 'Next steps'},
            ]}
          />
        </aside>
      </div>
    </div>
  );
}
