/**
 * Publish-up channel for the unified sidebar. The docs sidebar tree only
 * exists inside per-route metadata, provisioned by DocsSidebarProvider deep
 * in the DocRoot subtree — downstream of the rail, which mounts at the
 * Layout/Provider level. React data can't flow upstream, so the swizzled
 * DocRoot/Layout/Sidebar pushes its items into this context (in an effect,
 * with cleanup on unmount) and the rail reads them. null means "not on a
 * docs page" — the rail falls back to the primary icon nav.
 */
import {createContext, useContext, useMemo, useState, type ReactNode} from 'react';
import type {PropSidebar} from '@docusaurus/plugin-content-docs';

type RailNavValue = {
  items: PropSidebar | null;
  setItems: (items: PropSidebar | null) => void;
};

const RailNavContext = createContext<RailNavValue | null>(null);

export function RailNavProvider({children}: {children: ReactNode}): ReactNode {
  const [items, setItems] = useState<PropSidebar | null>(null);
  const value = useMemo(() => ({items, setItems}), [items]);
  return <RailNavContext.Provider value={value}>{children}</RailNavContext.Provider>;
}

export function useRailNav(): RailNavValue {
  const value = useContext(RailNavContext);
  if (!value) {
    throw new Error('useRailNav must be used inside RailNavProvider');
  }
  return value;
}
