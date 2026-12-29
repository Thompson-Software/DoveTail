/**
 * Wraps the stock LayoutProvider to mount the global rail *inside* the
 * provider tree — the rail's theme toggle needs useColorMode, which only
 * exists below this point. The providers render no DOM of their own, so the
 * rail lands at the top of the layout output; its fixed positioning makes
 * the exact DOM position irrelevant. RailNavProvider is the publish-up
 * channel the swizzled doc sidebar uses to hand its tree to the rail.
 */
import type {ReactNode} from 'react';
import LayoutProvider from '@theme-original/Layout/Provider';
import DocRail from '@site/src/components/DocRail';
import {RailNavProvider} from '@site/src/components/RailNavContext';

export default function LayoutProviderWrapper({children}: {children: ReactNode}): ReactNode {
  return (
    <LayoutProvider>
      <RailNavProvider>
        <DocRail />
        {children}
      </RailNavProvider>
    </LayoutProvider>
  );
}
