/**
 * The unified sidebar — the site's only desktop navigation column. Brand at
 * the top, utilities pinned to the bottom (search/blog links, then GitHub
 * and the theme toggle as an icon row). The middle is contextual:
 *
 * - On docs pages it renders the docs tree itself, using the theme's own
 *   DocSidebarItems so collapse/auto-expand/active-trail behavior is the
 *   battle-tested stock logic — the categories are the multi-accordion
 *   groups. Items arrive through the rail context, published up from the
 *   swizzled DocRoot sidebar (the tree data only exists per-route,
 *   downstream of the rail).
 * - Everywhere else (home, blog, search) it renders the primary icon nav.
 *
 * Styled entirely through --dt-* tokens in custom.css; hidden below the
 * sidebar breakpoint where the standard mobile navbar/drawer take over.
 */
import {useEffect, useRef, type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {useLocation} from '@docusaurus/router';
import {useColorMode} from '@docusaurus/theme-common';
import useIsBrowser from '@docusaurus/useIsBrowser';
import DocSidebarItems from '@theme/DocSidebarItems';
import {
  Blocks,
  BookOpen,
  Component,
  LayoutTemplate,
  Moon,
  Rss,
  Search,
  Sun,
} from 'lucide-react';
import {useRailNav} from '@site/src/components/RailNavContext';

/** GitHub's mark — brand icons left the icon set, so the octocat ships inline. */
function GithubMark({size = 16}: {size?: number}): ReactNode {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  );
}

const SECTIONS = [
  {label: 'Docs', to: '/docs/intro', match: ['/docs/intro', '/docs/guides', '/docs/foundations'], Icon: BookOpen},
  {label: 'Components', to: '/docs/components/overview', match: ['/docs/components'], Icon: Component},
  {label: 'Blocks', to: '/docs/blocks/marketing', match: ['/docs/blocks'], Icon: Blocks},
  {label: 'Templates', to: '/docs/templates/overview', match: ['/docs/templates'], Icon: LayoutTemplate},
];

function ThemeToggle(): ReactNode {
  const {colorMode, setColorMode} = useColorMode();
  const isBrowser = useIsBrowser();
  const dark = colorMode === 'dark';
  return (
    <button
      type="button"
      className="dt-rail-iconbtn"
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={dark ? 'Light mode' : 'Dark mode'}
      onClick={() => setColorMode(dark ? 'light' : 'dark')}>
      {/* SSR renders no icon — the server cannot know the user's mode, and a
          wrong guess would flash and hydration-mismatch. */}
      {isBrowser ? (dark ? <Sun size={16} /> : <Moon size={16} />) : null}
    </button>
  );
}

export default function DocRail(): ReactNode {
  const {pathname} = useLocation();
  const {items} = useRailNav();
  const scrollRef = useRef<HTMLDivElement>(null);

  // Keep the active leaf visible: the tree is far taller than the viewport,
  // and neither stock Docusaurus nor the browser scrolls a freshly expanded
  // sidebar to the current page. Only the rail's own scroll zone moves —
  // scrollIntoView would drag the whole window along — and only when the
  // active item is actually out of view, so same-category hops never jump.
  // The delay outlasts the category expand animation, which rewrites the
  // geometry we're measuring.
  useEffect(() => {
    if (!items) return;
    const timer = setTimeout(() => {
      const container = scrollRef.current;
      if (!container) return;
      const actives = container.querySelectorAll('.menu__link--active');
      const active = actives[actives.length - 1];
      if (!active) return;
      const a = active.getBoundingClientRect();
      const c = container.getBoundingClientRect();
      if (a.top < c.top || a.bottom > c.bottom) {
        container.scrollTop += a.top - c.top - c.height / 3;
      }
    }, 280);
    return () => clearTimeout(timer);
  }, [items, pathname]);
  const logoUrl = useBaseUrl('/img/logo.svg');
  const base = useBaseUrl('/');
  // pathname carries the baseUrl prefix (/dovetail/docs/…) — strip it before
  // matching or every prefix test misses on deployed builds.
  const path = pathname.startsWith(base) ? `/${pathname.slice(base.length)}` : pathname;
  const isActive = (matches: string[]) =>
    matches.some((m) => path === m || path.startsWith(`${m}/`));
  // Docs pages always publish their tree — but only after hydration, since
  // the publish happens in an effect. Until then the nav zone stays empty
  // rather than flashing the wrong navigation and immediately replacing it.
  const inDocs = path.startsWith('/docs');
  return (
    <aside className="dt-rail" aria-label="Site">
      <Link to="/" className="dt-rail-brand">
        <img src={logoUrl} alt="" className="dt-rail-logo" />
        <span className="dt-rail-wordmark">Dovetail</span>
      </Link>
      <div className="dt-rail-scroll thin-scrollbar" ref={scrollRef}>
        {items ? (
          <nav className="menu dt-rail-tree" aria-label="Docs">
            <ul className="theme-doc-sidebar-menu menu__list">
              <DocSidebarItems items={items} activePath={pathname} level={1} />
            </ul>
          </nav>
        ) : inDocs ? null : (
          <nav className="dt-rail-nav" aria-label="Primary">
            {SECTIONS.map(({label, to, match, Icon}) => (
              <Link
                key={to}
                to={to}
                className={`dt-rail-link${isActive(match) ? ' dt-rail-link--active' : ''}`}
                aria-current={isActive(match) ? 'page' : undefined}>
                <Icon size={16} aria-hidden="true" />
                <span>{label}</span>
              </Link>
            ))}
          </nav>
        )}
      </div>
      <div className="dt-rail-footer">
        <Link
          to="/search"
          className={`dt-rail-utility${path === '/search' ? ' dt-rail-link--active' : ''}`}
          aria-current={path === '/search' ? 'page' : undefined}>
          <Search size={16} aria-hidden="true" />
          <span>Search</span>
        </Link>
        <Link
          to="/blog"
          className={`dt-rail-utility${path.startsWith('/blog') ? ' dt-rail-link--active' : ''}`}
          aria-current={path.startsWith('/blog') ? 'page' : undefined}>
          <Rss size={16} aria-hidden="true" />
          <span>Blog</span>
        </Link>
        <div className="dt-rail-iconrow">
          <a
            href="https://github.com/Thompson-Software/dovetail"
            className="dt-rail-iconbtn"
            aria-label="Dovetail on GitHub"
            title="GitHub"
            target="_blank"
            rel="noopener noreferrer">
            <GithubMark size={16} />
          </a>
          <ThemeToggle />
        </div>
      </div>
    </aside>
  );
}
