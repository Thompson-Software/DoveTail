import {useEffect, useRef, useState} from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {Alert} from '@dovetail/ui';

interface PagefindResult {
  url: string;
  meta?: {title?: string};
  excerpt?: string;
  content?: string;
}

interface PagefindModule {
  init: () => Promise<void>;
  search: (term: string) => Promise<{results: {data: () => Promise<PagefindResult>}[]}>;
}

const QUICK_LINKS = [
  {label: 'Components', to: '/docs/components/overview', hint: '20 live components'},
  {label: 'Blocks', to: '/docs/blocks/marketing', hint: 'Assembled sections'},
  {label: 'Templates', to: '/docs/templates/sign-in', hint: 'Full-page compositions'},
  {label: 'Foundations', to: '/docs/foundations/color', hint: 'The token spec'},
  {label: 'Theming', to: '/docs/guides/theming', hint: 'Dark mode & accents'},
  {label: 'Using with AI', to: '/docs/guides/using-with-ai', hint: 'Agent skills'},
];

function escapeRe(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function Highlighted({text, query}: {text: string; query: string}) {
  const terms = query.trim().split(/\s+/).filter(Boolean).map(escapeRe);
  if (!terms.length) return <>{text}</>;
  const parts = text.split(new RegExp(`(${terms.join('|')})`, 'gi'));
  return (
    <>
      {parts.map((part, i) =>
        terms.some((t) => part.toLowerCase() === t.toLowerCase()) ? (
          <mark key={i} className="rounded-sm bg-warning-soft px-0.5 text-warning-text">
            {part}
          </mark>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

export default function SearchPage() {
  const {siteConfig} = useDocusaurusContext();
  const baseUrl = useBaseUrl('/');
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'ready' | 'error'>('idle');
  const [results, setResults] = useState<PagefindResult[]>([]);
  const pagefindRef = useRef<PagefindModule | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const getPagefind = async (): Promise<PagefindModule> => {
    if (pagefindRef.current) return pagefindRef.current;
    // webpackIgnore: pagefind.js is generated into build/pagefind at index
    // time — it doesn't exist at compile time, so it must stay a runtime URL.
    const mod = (await import(/* webpackIgnore: true */ `${baseUrl}pagefind/pagefind.js`)) as PagefindModule;
    await mod.init();
    pagefindRef.current = mod;
    return mod;
  };

  useEffect(() => {
    const q = query.trim();
    if (!q) {
      setResults([]);
      setStatus('idle');
      return;
    }
    setStatus('loading');
    const timer = setTimeout(async () => {
      try {
        const pf = await getPagefind();
        const res = await pf.search(q);
        const data = await Promise.all(res.results.slice(0, 20).map((r) => r.data()));
        setResults(data);
        setStatus('ready');
      } catch {
        setStatus('error');
      }
    }, 200);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, baseUrl]);

  const hrefFor = (url: string) => {
    if (url.startsWith(baseUrl)) return url;
    return url.startsWith('/') ? `${baseUrl.slice(0, -1)}${url}` : `${baseUrl}${url}`;
  };

  return (
    <Layout title="Search" description="Search the Dovetail docs.">
      <main className="mx-auto w-full max-w-3xl px-4 py-14">
        <h1 className="text-center text-3xl font-bold tracking-tight text-fg sm:text-4xl">
          Search the docs
        </h1>
        <p className="mt-2 text-center text-md text-fg-muted">
          Components, blocks, templates, foundations and guides — all indexed.
        </p>

        <div className="relative mt-8">
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Try “pricing”, “tokens”, or “accordion”…"
            aria-label="Search the docs"
            className="w-full rounded-lg border border-border bg-surface px-4 py-3 pr-16 text-md text-fg shadow-sm transition placeholder:text-fg-subtle focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent"
          />
          <kbd className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 rounded border border-border bg-subtle px-1.5 py-0.5 font-mono text-xs text-fg-subtle">
            ⌘K
          </kbd>
        </div>

        <div className="mt-8" aria-live="polite">
          {status === 'error' && (
            <Alert tone="warning" title="Search index not found">
              The Pagefind index only exists in production builds. Run{' '}
              <code className="rounded bg-subtle px-1">npm run build</code> then{' '}
              <code className="rounded bg-subtle px-1">npm run serve</code>, or
              search on the deployed site.
            </Alert>
          )}

          {status === 'idle' && (
            <div>
              <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-fg-subtle">
                Popular
              </h2>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {QUICK_LINKS.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="rounded-lg border border-border bg-surface p-4 transition hover:border-fg-subtle hover:shadow-sm">
                    <span className="block text-md font-medium text-fg">{link.label}</span>
                    <span className="mt-0.5 block text-sm text-fg-muted">{link.hint}</span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {status === 'loading' && (
            <p className="text-center text-sm text-fg-muted">Searching…</p>
          )}

          {status === 'ready' && results.length === 0 && (
            <p className="text-center text-md text-fg-muted">
              No results for “{query}”. Try different keywords.
            </p>
          )}

          {status === 'ready' && results.length > 0 && (
            <div>
              <p className="mb-4 text-sm text-fg-muted">
                {results.length} result{results.length === 1 ? '' : 's'} for{' '}
                <span className="font-medium text-fg">“{query}”</span>
              </p>
              <ul className="flex flex-col divide-y divide-border-soft rounded-lg border border-border bg-surface">
                {results.map((r, i) => (
                  <li key={i}>
                    <Link
                      to={hrefFor(r.url)}
                      className="block px-5 py-4 transition hover:bg-subtle">
                      <span className="block text-md font-medium text-fg">
                        {r.meta?.title || r.url}
                      </span>
                      {r.excerpt && (
                        <span className="mt-1 block text-sm leading-relaxed text-fg-muted">
                          <Highlighted text={r.excerpt} query={query} />
                        </span>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </main>
    </Layout>
  );
}
