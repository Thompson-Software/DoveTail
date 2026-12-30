/**
 * Replaces the stock doc-root sidebar. The desktop aside is gone by design —
 * the unified rail now carries the tree — so this component does two jobs:
 *
 * 1. Publishes the sidebar items up into the rail context (the rail mounts
 *    above DocRoot, so data can only travel by effect). Cleanup clears the
 *    items when the user leaves the docs, restoring the rail's fallback nav.
 * 2. Keeps the mobile secondary-menu filler alive. The desktop aside is
 *    display:none below the sidebar breakpoint even in stock Docusaurus —
 *    mobile docs navigation actually happens through this filler, which is
 *    what populates the hamburger drawer's drill-in panel with the tree.
 */
import {useEffect, type ReactNode} from 'react';
import {useWindowSize} from '@docusaurus/theme-common';
import DocSidebarMobile from '@theme/DocSidebar/Mobile';
import {useLocation} from '@docusaurus/router';
import {useRailNav} from '@site/src/components/RailNavContext';
import type {PropSidebar} from '@docusaurus/plugin-content-docs';

export default function DocRootLayoutSidebar({
  sidebar,
}: {
  sidebar: PropSidebar;
  hiddenSidebarContainer: boolean;
  setHiddenSidebarContainer: (value: unknown) => void;
}): ReactNode {
  const {setItems} = useRailNav();
  const {pathname} = useLocation();
  const windowSize = useWindowSize();

  useEffect(() => {
    setItems(sidebar);
    return () => setItems(null);
  }, [sidebar, setItems]);

  // onCollapse/isHidden belong to the desktop collapse button, which is
  // gone with the aside — the mobile filler never reads them.
  return windowSize === 'mobile' ? (
    <DocSidebarMobile
      sidebar={sidebar}
      path={pathname}
      onCollapse={() => undefined}
      isHidden={false}
    />
  ) : null;
}
